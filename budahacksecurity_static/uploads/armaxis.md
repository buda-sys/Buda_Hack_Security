### Challenge description

Deep in the Frontier, Armaxis fuels the enemy's dominion, dispatching weapons to crush the rebellion. Fortified and hidden, it controls the vital supply chains. Yet a weakness whispers an opportunity, a crack to expose its secrets and disrupt its power.

### 1. Analysis

To get started with this challenge, we perform an initial exploration of the web application in order to identify its features and understand how we can interact with it.

On entering, we notice that there is a login panel and an email inbox tied to the address `test@email.htb`. Our first step, therefore, will be to register using this email, since it will let us receive the messages sent by the application.

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis1.png" style="max-width:100%; border-radius:8px;">

Once registration is complete and we are logged in, we see that we have access to a dashboard. For now, though, it is empty and shows no relevant information.

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis2.png" style="max-width:100%; border-radius:8px;">

After reviewing the available features, we decide to focus on the **password change** option, with the goal of analyzing how the account recovery process works.

When requesting the password change, we observe that the application sends a token to the inbox of the user `test@email.htb`.

Here we find an interesting behavior: the token we received can also be used to try to change the password of another email address. This leads us to suspect that the application is not correctly verifying which account the token belongs to.

So, if we manage to identify the administrator's email address by reviewing the application's code, we could check whether it is possible to use the token generated from our test account to carry out the recovery of the administrator's account.

It is worth noting that the token is single-use, so once it has been used, it cannot be used again.

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis3.png" style="max-width:100%; border-radius:8px;">

#### 1.2 Reviewing the web application's code

After identifying the possible flaw in the password recovery process, our next step will be to review the web application's files to find information that helps us continue with the challenge.

To do this, we start by inspecting the project's directory structure:

```
tree
```

While reviewing the files, we find one called `database.js`, inside the `challenge` directory. This file catches our attention because it contains information related to the users registered in the application.

We decide to look for references to possible administrative accounts using the following command:

```
cat challenge/database.js | grep -rnE "admin|ADMIN|Administrators|administrador" 2>/dev/null
```

As a result, we find the following information:

```
challenge/database.js:54:        "admin@armaxis.htb",
challenge/database.js:56:        "admin",
```

This way, we manage to identify the administrator's email address: `admin@armaxis.htb`.

Remember that earlier we discovered that the token generated from our test account could be used to try to change the password of other email addresses. Now that we know the administrator's email, we have the information needed to test this hypothesis.

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis4.png" style="max-width:100%; border-radius:8px;">

#### 1.3 Analyzing the Markdown feature

Continuing with the source code review, we find another interesting feature in the `markdown.js` file. On inspecting its contents, we observe the following function:

```
function parseMarkdown(content) {
    if (!content) return '';
    return md.render(
        content.replace(/\!\[.*?\]\((.*?)\)/g, (match, url) => {
            try {
                const fileContent = execSync(`curl -s ${url}`);
                const base64Content = Buffer.from(fileContent).toString('base64');
                return `<img src="data:image/*;base64,${base64Content}" alt="Embedded Image">`;
            } catch (err) {
                console.error(`Error fetching image from URL ${url}:`, err.message);
                return `<p>Error loading image: ${url}</p>`;
            }
        })
    );
}
```

Analyzing this function, we see that the application processes the Markdown content and looks for images using their usual syntax.

However, we find something important in the way these images are processed: the backend uses `execSync()` to run a `curl -s` command with the provided URL.

The retrieved content is then converted to Base64 and embedded inside an HTML `<img>` tag to display the image in the application.

This catches our attention because the URL is placed directly inside the operating system command, with no prior validation visible in the analyzed code snippet.

### 2. Exploiting local file read

Taking advantage of the behavior we found in the `parseMarkdown()` function, we decide to test whether we could use the `file://` scheme to access local files on the server.

```
![test](file://flag.txt)
```

The test was successful. The application processed the reference to the local file, retrieved its content, and then converted it to Base64 to embed it inside an HTML `<img>` tag.

As a result, we got the following response:

<img src="/budahacksecurity/uploads/md_images/armaxis/armaxis5.png" style="max-width:100%; border-radius:8px;">

Looking at the response, we identify that the retrieved content was Base64-encoded. We therefore proceeded to decode it and managed to recover the challenge flag:

```
echo "SFRCe200cmtkMHduX2J1Z3NfMW5fdGgzX3cxbGQhfQo=" | base64 -d
```

With this we confirm that it was possible to access a local file on the server by abusing the insecure processing of Markdown image references.

This behavior represents an **arbitrary local file read (Local File Read)** vulnerability, since the application allows retrieving content from the server's file system through a feature that was originally meant to display images.
