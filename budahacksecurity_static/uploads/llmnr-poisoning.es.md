
En entornos Windows, cuando una máquina intenta resolver un nombre de host en la red y el servidor DNS no tiene respuesta, el sistema operativo recurre a protocolos alternativos de resolución de nombres como **LLMNR** (Link-Local Multicast Name Resolution) y **NBT-NS** (NetBIOS Name Service).

Estos protocolos fueron diseñados para facilitar la comunicación en redes pequeñas sin infraestructura DNS completa. Sin embargo, su naturaleza basada en **broadcast** los hace inherentemente inseguros: cualquier dispositivo en el mismo segmento de red puede responder a estas consultas, sea legítimo o no.

Un atacante posicionado en la misma red local puede aprovechar esto para hacerse pasar por el host que la víctima está buscando, capturando las credenciales que Windows envía automáticamente durante el proceso de autenticación.

Este tipo de ataque es especialmente peligroso porque:

- No requiere interacción directa con la víctima
- Windows lo realiza automáticamente y de forma silenciosa
- Está habilitado por defecto en todas las versiones modernas de Windows
- Las credenciales capturadas pueden ser crackeadas offline o usadas en ataques de relay


### LLMNR y NBT-NS

**Link-Local Multicast Name Resolution `(LLMNR)`** y **NetBIOS Name Service `(NBT-NS)`** son componentes de Microsoft Windows que funcionan como métodos alternativos de resolución de nombres cuando el DNS falla. Cuando un host no puede ser encontrado mediante DNS, Windows automáticamente envía en broadcast una consulta a todos los dispositivos del segmento de red local preguntando si alguien conoce el nombre de host solicitado.

El protocolo `LLMNR` usa el puerto `5355` sobre UDP de forma nativa. Si LLMNR falla, se usa `NBT-NS` en su lugar, el cual es responsable de identificar sistemas en la red local por su nombre NetBIOS. Este protocolo usa el puerto `137` sobre UDP.

 
### ¿Por qué son vulnerables por defecto en Windows? 

Por defecto, estos protocolos envían consultas en broadcast a todos los hosts del segmento de red. Esto significa que cualquier dispositivo en la misma red puede responder a estas peticiones, sea legítimo o no. Un atacante puede abusar de este comportamiento envenenando las consultas LLMNR y NBT-NS usando una herramienta como Responder, haciéndose pasar por un host que se supone pertenece al dominio de red y capturando el tráfico de autenticación que Windows envía automáticamente.


**Ejemplo del envenenamiento para LLMNR\NBT-NS**

<img src="/budahacksecurity/uploads/md_images/llmnr-nbt-ns/llmnr.png" style="max-width:100%; border-radius:8px;">



El flujo completo del ataque paso a paso:

1. La víctima intenta acceder a `\\fileserver`
2. El DNS no puede encontrar el host y responde con `NXDOMAIN`
3. Windows envía en broadcast una consulta `LLMNR/NBT-NS` a toda la red
4. Responder intercepta el broadcast y responde haciéndose pasar por `\\fileserver`
5. La víctima se autentica automáticamente enviando su hash `NTLMv2`
6. Responder captura y guarda el hash para crackeo offline

### **Impacto en el Mundo Real**

El impacto de esta técnica es bastante severo. Incluso en 2026, el envenenamiento de LLMNR y NBT-NS sigue siendo un vector de ataque completamente funcional que continúa afectando a organizaciones en todo el mundo. A pesar de ser una vulnerabilidad bien conocida, la mayoría de los entornos Windows todavía tienen estos protocolos habilitados por defecto, lo que hace que esta técnica sea relevante en el pentesting moderno y en ataques del mundo real.

Las consecuencias de un ataque exitoso pueden incluir:

- Captura de credenciales `NTLMv2` válidas de usuarios del dominio
- Movimiento lateral a través de la red usando los hashes capturados
- Compromiso total del dominio si se captura una cuenta de usuario privilegiada
- Ataques de Pass-the-Hash o NTLM Relay sin siquiera necesitar crackear el hash

El hecho de que este ataque no requiera **acceso previo**, **explotación**, ni **interacción de la víctima** más allá de la actividad normal de red, lo convierte en una de las técnicas pasivas más peligrosas en una evaluación de red interna.

### **Reconocimiento**

Usamos **Wireshark** para analizar pasivamente el tráfico de red e identificar si los protocolos LLMNR y NBT-NS estaban activos en la máquina objetivo. Este enfoque nos permite observar las consultas en broadcast sin enviar ningún tráfico a la red, haciéndolo completamente pasivo e indetectable.

<img src="/budahacksecurity/uploads/md_images/llmnr-nbt-ns/llmnr2.png" style="max-width:100%; border-radius:8px;">

La captura de Wireshark muestra las consultas LLMNR (UDP :5355) y los broadcasts NBT-NS (UDP :137) generados por el objetivo Windows 10 al intentar resolver el host inexistente `\\fileserver`.

### Ataque desde Linux usando Responder

En sistemas Linux, la herramienta preferida para el envenenamiento de LLMNR y NBT-NS es **Responder**, desarrollada por Laurent Gaffié. Esta escucha en la interfaz de red y responde automáticamente a las consultas en broadcast, capturando hashes `NTLMv2` de los objetivos Windows.

También podemos verificar si LLMNR y NBT-NS están activos en el objetivo usando **Responder** en modo análisis. Este método es completamente pasivo — escucha las consultas en broadcast sin enviar ninguna respuesta envenenada.


```
sudo python3 Responder.py -I vboxnet0 -A
```

<img src="/budahacksecurity/uploads/md_images/llmnr-nbt-ns/llmnr3.png" style="max-width:100%; border-radius:8px;">

Responder ejecutándose en modo análisis (flag `-A`), confirmando que el objetivo `192.168.56.101` está enviando activamente en broadcast consultas LLMNR, NBT-NS y MDNS para el host inexistente `fileserver`. No se envió ninguna respuesta envenenada en esta etapa.


**Envenenamiento con Responder**

```
sudo python3 Responder.py -I vboxnet0 -wF
```

<img src="/budahacksecurity/uploads/md_images/llmnr-nbt-ns/llmnr4.png" style="max-width:100%; border-radius:8px;">


Responder envenenó exitosamente las consultas LLMNR, NBT-NS y MDNS del objetivo `192.168.56.101`, capturando el hash `NTLMv2` del usuario `prueba` en la máquina `DESKTOP-PU9T0VF`


### Crackeo del Hash NTLMv2 con hashcat y John The Ripper

Después de capturar el hash NTLMv2, localizamos el archivo almacenado por Responder en el directorio de logs y procedimos a crackearlo offline usando Hashcat y John The Ripper con la wordlist `rockyou.txt`.

```
 ls /home/bda/Desktop/herramientas/Responder/logs/
```

**Hashcat**

```
hashcat -m 5600  '/home/bda/Desktop/herramientas/Responder/logs/SMB-NTLMv2-SSP-fe80::be7a:cec5:5762:5462.txt'   /usr/share/dict/rockyou.txt
```

<img src="/budahacksecurity/uploads/md_images/llmnr-nbt-ns/llmnr5.png" style="max-width:100%; border-radius:8px;">


Hashcat crackeó exitosamente el hash, revelando la contraseña en texto plano -> `12345`


**John The Ripper**
```
john --wordlist=/usr/share/dict/rockyou.txt
'/home/bda/Desktop/herramientas/Responder/logs/SMB-NTLMv2-SSP-fe80::be7a:cec5:5762:5462.txt'
```

<img src="/budahacksecurity/uploads/md_images/llmnr-nbt-ns/llmnr6.png" style="max-width:100%; border-radius:8px;">



### Ataque desde Windows usando Inveigh


Si tenemos acceso a la máquina Windows objetivo con privilegios de administrador, podemos realizar el mismo ataque de envenenamiento de LLMNR y NBT-NS directamente desde Windows usando **Inveigh**, una herramienta basada en PowerShell que replica la funcionalidad de Responder.

Importamos el módulo Inveigh e iniciamos el ataque de envenenamiento:

```
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
Import-Module .\Inveigh.ps1
Invoke-Inveigh -ConsoleOutput Y -LLMNR Y -NBNS Y -FileOutput Y
```

<img src="/budahacksecurity/uploads/md_images/llmnr-nbt-ns/llmnr7.png" style="max-width:100%; border-radius:8px;">


Inveigh capturó exitosamente el hash NTLMv2 del usuario `prueba` desde la máquina víctima `192.168.56.101 (DESKTOP-PU9T0VF)` a través del puerto SMB 445. El hash se guardó automáticamente en `Inveigh-NTLMv2.txt` para su crackeo offline.


### Inveigh.exe

`Inveigh.exe` es la versión original en C# de Inveigh, que ofrece un mejor rendimiento y funcionalidades adicionales en comparación con el módulo de PowerShell. Realiza el mismo ataque de envenenamiento de LLMNR y NBT-NS pero se ejecuta como un ejecutable independiente, lo que lo hace ideal para escenarios donde la ejecución de PowerShell está restringida.

```
.\Inveigh.exe
```


<img src="/budahacksecurity/uploads/md_images/llmnr-nbt-ns/llmnr8.png" style="max-width:100%; border-radius:8px;">


Inveigh comenzó inmediatamente a envenenar las consultas LLMNR y NBT-NS en el segmento de red, y cuando la víctima intentó resolver el host inexistente `\\fileserver`, el hash NTLMv2 fue capturado exitosamente y guardado para su crackeo offline.

