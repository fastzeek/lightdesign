# Recessed Lighting Planner

A web-based 2D application designed to assist users in planning and visualizing recessed lighting placements in a room or floor plan. Features include orthogonal wall drawing, object placement, light scallop generation, and glare detection.

## Local Development

1. Install dependencies:
   `npm install`
2. Start the development server:
   `npm run start-dev` (Assuming you configure package.json for this)

## Docker Deployment (via Portainer)

The easiest way to deploy this application to a self-hosted server is by using [Portainer](https://www.portainer.io/) Stacks, which will build the static React bundle using Node.js and serve it efficiently via Nginx.

### Prerequisites
* You have Portainer installed and running on your server.
* You are logged into your Portainer dashboard.

### Deployment Instructions

#### Option A: Deploy via GitHub Repository (Recommended)
This method allows you to easily pull updates from your repository in the future.

1. In Portainer, navigate to your local environment and click on **Stacks**.
2. Click **+ Add stack**.
3. Name the stack (e.g., `lighting-planner`).
4. In the **Build method** section, select **Repository**.
5. Enter the Repository URL: `https://github.com/fastzeek/lightdesign` (or your fork URL).
6. Set the Repository reference to `refs/heads/main` (or the specific branch you are using).
7. Ensure the **Compose path** is set to `docker-compose.yml`.
8. Scroll down and click **Deploy the stack**.
   *(Note: The first deployment may take a few minutes as it downloads the Node image and compiles the React application).*
9. Once deployed, the application will be accessible at `http://<your-server-ip>:8080`.

#### Option B: Deploy via Web Editor (Manual Copy/Paste)
If you prefer not to link the repository, you can deploy manually.

1. In Portainer, navigate to **Stacks** -> **+ Add stack**.
2. Name the stack (e.g., `lighting-planner`).
3. Select **Web editor** as the Build method.
4. Copy the contents of the `docker-compose.yml` file from this repository and paste it into the editor:
   ```yaml
   version: '3.8'

   services:
     recessed-lighting-planner:
       build:
         context: .
         dockerfile: Dockerfile
       image: recessed-lighting-planner:latest
       container_name: recessed_lighting_planner
       ports:
         - "8080:80"
       restart: unless-stopped
   ```
5. Click **Deploy the stack**.

### Changing the Port
By default, the application maps to port `8080` on your host machine. If you want to use a different port, modify the `ports` mapping in `docker-compose.yml` before deploying:
```yaml
    ports:
      - "80:80" # Maps port 80 on host to port 80 in container
```
