
La forma más efectiva de prevenir ataques de envenenamiento de LLMNR y NBT-NS es simplemente deshabilitar ambos protocolos en todas las máquinas Windows del entorno.

**Deshabilitar LLMNR vía Group Policy:**

```
→ wind + r 
→ gpedit.msc
→ Administrative Templates
→ Network → DNS Client
→ Turn off Multicast Name Resolution
→ Set to: Enabled
```
<img src="/budahacksecurity/uploads/md_images/mllmnr/mll.png" style="max-width:100%; border-radius:8px;">



**Deshabilitar NBT-NS**
```
Control Panel → Network Adapter → Properties → IPv4 → Advanced → WINS → Disable NetBIOS over TCP/IP
```


<img src="/budahacksecurity/uploads/md_images/mllmnr/mll2.png" style="max-width:100%; border-radius:8px;">


**Verificar que la Mitigación Funciona**

Después de aplicar las mitigaciones, necesitamos confirmar que el ataque ya no es efectivo. Para esto, volvemos a ejecutar Responder en la máquina atacante e intentamos provocar el mismo broadcast desde la víctima.

<img src="/budahacksecurity/uploads/md_images/mllmnr/mll3.png" style="max-width:100%; border-radius:8px;">


**Hallazgo Importante — MDNS como Vector de Respaldo**

Durante la verificación de la mitigación, observamos que incluso después de deshabilitar tanto LLMNR como NBT-NS en la máquina víctima, Responder seguía siendo capaz de envenenar la red y capturar el hash NTLMv2. Esto se debe a que **mDNS (Multicast DNS)** permaneció activo y fue usado como protocolo de resolución de respaldo.

```
[MDNS] Poisoned answer sent to 192.168.56.101 for name fileserver.local
[SMB]  NTLMv2-SSP Hash captured for .\prueba
```

Esto demuestra que deshabilitar únicamente LLMNR y NBT-NS **no es suficiente**. mDNS también debe deshabilitarse explícitamente para mitigar completamente este vector de ataque.

Para deshabilitar mDNS en Windows:

```powershell
reg add "HKLM\SYSTEM\CurrentControlSet\Services\Dnscache\Parameters" /v EnableMDNS /t REG_DWORD /d 0 /f
```

<img src="/budahacksecurity/uploads/md_images/mllmnr/mll4.png" style="max-width:100%; border-radius:8px;">


Reiniciar la Máquina

<video controls width="100%" preload="metadata">
  <source src="uploads/md_images/mllmnr/mll5.mp4" type="video/mp4">
  Tu navegador no soporta video MP4.
</video>

**Mitigación Verificada Exitosamente**

Como se observa en la demostración grabada, después de deshabilitar LLMNR, NBT-NS y mDNS en la máquina víctima, Responder ya no fue capaz de capturar ningún hash NTLMv2 ni establecer ninguna conexión envenenada. La herramienta permaneció inactiva sin ninguna actividad, confirmando que los tres protocolos deben deshabilitarse para protegerse completamente contra este vector de ataque.


**Mitigaciones adicionales:** 

- Habilitar **SMB Signing** para prevenir ataques de NTLM relay incluso si se capturan hashes 
- Aplicar **políticas de contraseñas fuertes** para hacer inviable el cracking offline 
- Usar **Network Access Control (NAC)** para prevenir dispositivos no autorizados en la red 
- Monitorear el tráfico de red en busca de actividad anormal de broadcast de LLMNR y NBT-NS 
- Desplegar **Intrusion Detection Systems (IDS)** para alertar sobre intentos de envenenamiento

**MITRE ATT&CK Framework**

Esta técnica está documentada en el framework MITRE ATT&CK como:

|Campo|Detalle|
|---|---|
|ID|`T1557.001`|
|Nombre|Adversary-in-the-Middle: LLMNR/NBT-NS Poisoning and SMB Relay|
|Táctica|Credential Access, Collection|
|Plataforma|Windows|
|Última Modificación|24 de octubre de 2025|

Este ataque se clasifica como una sub-técnica de **Adversary-in-the-Middle (T1557)**. Ha sido utilizado por actores de amenazas reales, incluyendo **Lazarus Group** y **Wizard Spider**, demostrando su relevancia en ataques del mundo real más allá de entornos de laboratorio controlados.

