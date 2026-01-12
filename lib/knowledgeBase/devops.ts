import { Topic } from "./types"

export const devopsTopics: Topic[] = [
  {
    "id": "docker-essentials",
    "title": "Docker Essentials",
    "description": "An introduction to Docker, covering core concepts, basic commands, and best practices for developers to build, run, and manage containerized applications.",
    "category": "devops",
    "subcategory": "Containerization",
    "tags": [
      "docker",
      "containers",
      "virtualization",
      "devops",
      "images",
      "dockerfile",
      "docker-compose"
    ],
    "sections": [
      {
        "title": "What is Docker?",
        "content": [
          {
            "type": "html",
            "content": "<p><strong>Docker</strong> is an open-source platform that enables developers to automate the deployment, scaling, and management of applications inside lightweight, portable units called <strong>containers</strong>. Unlike virtual machines, Docker containers share the host OS kernel, making them much lighter and faster to start.</p><p>It provides a standardized way to package your application and all its dependencies into a single unit that can run consistently across any environment, from your local development machine to production servers.</p>"
          },
          {
            "type": "html",
            "content": "<ul><li><strong>Consistency:</strong> Ensures applications run identically across development, testing, and production environments.</li><li><strong>Isolation:</strong> Containers isolate applications from each other and from the host system.</li><li><strong>Portability:</strong> A containerized application can run on any system with Docker installed.</li><li><strong>Efficiency:</strong> Containers are lightweight, using fewer resources than traditional virtual machines.</li><li><strong>Speed:</strong> Faster startup times for applications.</li></ul>"
          },
          {
            "type": "image",
            "url": "https://example.com/images/docker-logo.png",
            "alt": "Docker Logo",
            "caption": "The official Docker logo, symbolizing containerization."
          }
        ]
      },
      {
        "title": "Core Docker Concepts",
        "content": [
          {
            "type": "html",
            "content": "<h3>Docker Images</h3><p>A <strong>Docker Image</strong> is a read-only template with instructions for creating a Docker container. It's essentially a blueprint that contains the application code, runtime, libraries, environment variables, and configuration files needed for an application to run. Images are built from a Dockerfile.</p>"
          },
          {
            "type": "html",
            "content": "<h3>Docker Containers</h3><p>A <strong>Docker Container</strong> is a runnable instance of a Docker Image. You can create, start, stop, move, or delete a container. Each container is an isolated environment, ensuring that applications and their dependencies don't interfere with each other.</p>"
          },
          {
            "type": "html",
            "content": "<h3>Dockerfile</h3><p>A Dockerfile is a text document that contains all the commands a user could call on the command line to assemble an image. Docker reads these instructions to automatically build an image.</p>"
          },
          {
            "type": "code",
            "language": "bash",
            "code": "# Example Dockerfile for a Node.js application\nFROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nEXPOSE 3000\nCMD [\"npm\", \"start\"]",
            "title": "Basic Node.js Dockerfile"
          },
          {
            "type": "html",
            "content": "<h3>Docker Hub</h3><p><strong>Docker Hub</strong> is a cloud-based registry service provided by Docker where you can find and share Docker images. It's like GitHub for Docker images, hosting official images from vendors and public/private images from users.</p>"
          },
          {
            "type": "image",
            "url": "https://example.com/images/docker-architecture.png",
            "alt": "Docker Architecture Diagram",
            "caption": "Diagram illustrating Docker Client, Daemon, Registries, Images, and Containers."
          }
        ]
      },
      {
        "title": "Essential Docker Commands",
        "content": [
          {
            "type": "html",
            "content": "<h3>1. Build an Image</h3><p>The docker build command constructs a Docker image from a Dockerfile and a 'context'. The -t flag tags the image with a name and optional version.</p>"
          },
          {
            "type": "command",
            "commands": [
              {
                "name": "docker build -t my-nodejs-app:1.0 .",
                "description": "Builds an image named 'my-nodejs-app' with tag '1.0' from the current directory's Dockerfile."
              }
            ]
          },
          {
            "type": "html",
            "content": "<h3>2. Run a Container</h3><p>The docker run command creates and starts a new container from an image. Key flags include:</p><ul><li>-d: Run container in detached mode (in the background).</li><li>-p <host_port>:<container_port>: Publish a container's port(s) to the host.</li><li>--name <container_name>: Assign a name to the container.</li></ul>"
          },
          {
            "type": "command",
            "commands": [
              {
                "name": "docker run -d -p 80:3000 --name my-app-instance my-nodejs-app:1.0",
                "description": "Runs 'my-nodejs-app' in detached mode, mapping host port 80 to container port 3000, and names the container 'my-app-instance'."
              }
            ]
          },
          {
            "type": "html",
            "content": "<h3>3. List Containers and Images</h3><p>To see running containers, use docker ps. To see all containers (running and stopped), add -a. To list all images, use docker images.</p>"
          },
          {
            "type": "command",
            "commands": [
              {
                "name": "docker ps",
                "description": "Lists all currently running containers."
              },
              {
                "name": "docker ps -a",
                "description": "Lists all containers, including stopped ones."
              },
              {
                "name": "docker images",
                "description": "Lists all local Docker images."
              }
            ]
          },
          {
            "type": "html",
            "content": "<h3>4. Stop and Remove Containers</h3><p>Use docker stop to gracefully stop a running container and docker rm to remove it. You can reference containers by name or ID.</p>"
          },
          {
            "type": "command",
            "commands": [
              {
                "name": "docker stop my-app-instance",
                "description": "Stops the container named 'my-app-instance'."
              },
              {
                "name": "docker rm my-app-instance",
                "description": "Removes the container named 'my-app-instance'."
              }
            ]
          },
          {
            "type": "html",
            "content": "<h3>5. Remove Images</h3><p>To remove an image, use docker rmi. You might need to remove all containers based on an image before removing the image itself.</p>"
          },
          {
            "type": "command",
            "commands": [
              {
                "name": "docker rmi my-nodejs-app:1.0",
                "description": "Removes the image 'my-nodejs-app' with tag '1.0'."
              },
              {
                "name": "docker system prune -a",
                "description": "Removes all stopped containers, dangling images, and unused networks/volumes (use with caution)."
              }
            ]
          }
        ]
      },
      {
        "title": "Docker Compose for Multi-Container Apps",
        "content": [
          {
            "type": "html",
            "content": "<p><strong>Docker Compose</strong> is a tool for defining and running multi-container Docker applications. With Compose, you use a YAML file to configure your application's services, then create and start all services from your configuration in a single command.</p>"
          },
          {
            "type": "code",
            "language": "yaml",
            "code": "version: '3.8'\nservices:\n  web:\n    build: .\n    ports:\n      - \"80:3000\"\n    depends_on:\n      - db\n  db:\n    image: postgres:13\n    environment:\n      POSTGRES_DB: mydatabase\n      POSTGRES_USER: user\n      POSTGRES_PASSWORD: password",
            "title": "docker-compose.yml example"
          },
          {
            "type": "html",
            "content": "<p>To start services defined in a docker-compose.yml file:</p>"
          },
          {
            "type": "command",
            "commands": [
              {
                "name": "docker-compose up -d",
                "description": "Builds, creates, starts, and attaches to containers for all services in the configuration, running them in detached mode."
              },
              {
                "name": "docker-compose down",
                "description": "Stops and removes containers, networks, and volumes defined in the `docker-compose.yml` file."
              }
            ]
          }
        ]
      },
      {
        "title": "Docker Best Practices",
        "content": [
          {
            "type": "html",
            "content": "<h3>Minimize Image Size</h3><p>Smaller images are faster to build, push, pull, and less vulnerable. Use minimal base images (e.g., alpine variants), leverage multi-stage builds, and clean up unnecessary files.</p>"
          },
          {
            "type": "alert",
            "variant": "tip",
            "content": "Always aim for the smallest possible base image that meets your application's requirements. For example, use node:18-alpine instead of node:18."
          },
          {
            "type": "html",
            "content": "<h3>Use Multi-Stage Builds</h3><p>Multi-stage builds allow you to use multiple FROM statements in your Dockerfile. This is incredibly useful for separating build-time dependencies from runtime dependencies, resulting in a significantly smaller final image.</p>"
          },
          {
            "type": "code",
            "language": "bash",
            "code": "# Multi-stage build example\nFROM node:18-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nRUN npm run build\n\nFROM node:18-alpine\nWORKDIR /app\nCOPY --from=builder /app/build ./build\nCOPY --from=builder /app/node_modules ./node_modules\nCOPY package*.json .\nEXPOSE 3000\nCMD [\"npm\", \"start\"]",
            "title": "Multi-stage Dockerfile"
          },
          {
            "type": "html",
            "content": "<h3>Leverage .dockerignore</h3><p>Just like .gitignore, a .dockerignore file specifies files and directories to exclude when building an image. This prevents unnecessary files (like node_modules or .git) from being sent to the Docker daemon, speeding up builds and reducing image size.</p>"
          },
          {
            "type": "alert",
            "variant": "warning",
            "content": "Always include a .dockerignore file in your project root to prevent sensitive files or large build artifacts from being copied into your image."
          }
        ]
      }
    ]
  },
  {
  "id": "docker-compose-overview",
  "title": "Docker Compose",
  "description": "A tool for defining and running multi-container Docker applications using a YAML file.",
  "category": "devops",
  
  "tags": [
    "docker",
    "compose",
    "containerization",
    "orchestration",
    "devops",
    "yaml"
  ],
  "sections": [
    {
      "title": "What is Docker Compose?",
      "content": [
        {
          "type": "html",
          "content": "<ul><li><strong>Definition:</strong> A tool that simplifies the definition and running of multi-container Docker applications.</li><li>Uses a docker-compose.yaml file to configure application services, networks, and volumes.</li><li>Enables starting, stopping, and rebuilding an entire application stack with a single command.</li></ul>"
        }
      ]
    },
    {
      "title": "Why Use Docker Compose?",
      "content": [
        {
          "type": "html",
          "content": "<ul><li><strong>Simplified Orchestration:</strong> Manages complex applications with multiple interdependent containers.</li><li><strong>Consistent Environments:</strong> Ensures development, testing, and production environments are identical.</li><li><strong>Local Development:</strong> Easily spin up and tear down isolated application stacks for development.</li><li><strong>Dependency Management:</strong> Automatically handles service startup order and networking.</li></ul>"
        }
      ]
    },
    {
      "title": "Key Concepts",
      "content": [
        {
          "type": "html",
          "content": "<ul><li><strong>Services:</strong> Individual containers (e.g., a web server, a database, an API). Each service is defined by a specific image and configuration.</li><li><strong>Networks:</strong> Custom networks allowing services to communicate with each other securely and in isolation.</li><li><strong>Volumes:</strong> Mechanisms for persisting data generated by Docker containers, ensuring data is not lost when containers are stopped or removed.</li></ul>"
        }
      ]
    },
    {
      "title": "docker-compose.yaml Structure",
      "content": [
        {
          "type": "html",
          "content": "<p>Defines services, networks, and volumes for an application.</p>"
        },
        {
          "type": "code",
          "language": "yaml",
          "code": "version: '3.8'\nservices:\n  webapp:\n    build: .\n    ports:\n      - \"80:8000\"\n    environment:\n      DB_HOST: db\n    depends_on:\n      - db\n  db:\n    image: postgres:13\n    volumes:\n      - db_data:/var/lib/postgresql/data\n    environment:\n      POSTGRES_DB: myapp\n      POSTGRES_USER: user\n      POSTGRES_PASSWORD: password\nvolumes:\n  db_data:",
          "title": "Minimal docker-compose.yaml example"
        },
        {
          "type": "image",
          "url": "https://docs.docker.com/compose/images/compose-application.png",
          "alt": "Diagram illustrating a multi-container Docker Compose application.",
          "caption": "A typical Docker Compose setup with multiple services."
        }
      ]
    },
    {
      "title": "Common Docker Compose Commands",
      "content": [
        {
          "type": "command",
          "commands": [
            {
              "name": "docker compose up",
              "description": "Builds, creates, starts, and attaches to containers."
            },
            {
              "name": "docker compose up -d",
              "description": "Starts containers in detached mode (runs in the background)."
            },
            {
              "name": "docker compose down",
              "description": "Stops and removes containers, networks, and volumes created by up."
            },
            {
              "name": "docker compose build",
              "description": "Builds or rebuilds service images defined in the YAML file."
            },
            {
              "name": "docker compose ps",
              "description": "Lists containers for services."
            }
          ]
        }
      ]
    },
    {
      "title": "Interview Tips",
      "content": [
        {
          "type": "alert",
          "variant": "tip",
          "content": "Be prepared to explain the role of depends_on, ports, volumes, and networks in a docker-compose.yaml. Discuss scenarios where Compose is preferred over plain Docker commands."
        }
      ]
    }
  ]
},
  {
    id: "nginx-config",
    title: "Nginx Configuration",
    description: "Common Nginx configurations and reverse proxy setup",
    category: "devops",
    subcategory: "webserver",
    tags: ["nginx", "webserver", "proxy"],
    sections: [
      {
        title: "Basic Nginx Setup",
        description: "Setting up Nginx as a reverse proxy",
        codeBlocks: [
          {
            language: "nginx",
            code: `server {
    listen 80;
    server_name example.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}`,
          },
        ],
        resources: [
          {
            label: "Nginx Documentation",
            url: "https://nginx.org/en/docs",
            type: "documentation",
          },
        ],
      },
    ],
  },
  {
    id: "systemd-basics",
    title: "systemd Basics",
    description: "Essential systemd commands for service management",
    category: "devops",
    subcategory: "linux",
    tags: ["systemd", "linux", "services"],
    sections: [
      {
        title: "Service Management",
        description: "Core systemd commands for controlling system services",
        commands: [
          {
            name: "systemctl start service_name",
            description: "Start a stopped service immediately",
          },
          {
            name: "systemctl stop service_name",
            description: "Stop a running service immediately",
          },
          {
            name: "systemctl restart service_name",
            description: "Stop then start a service",
          },
          {
            name: "systemctl status service_name",
            description: "Check current status and recent logs of a service",
          },
          {
            name: "systemctl enable service_name",
            description: "Configure service to start automatically on boot",
          },
          {
            name: "systemctl disable service_name",
            description: "Prevent service from starting automatically on boot",
          },
        ],
        resources: [
          {
            label: "systemd Documentation",
            url: "https://www.freedesktop.org/software/systemd/man/latest",
            type: "documentation",
          },
        ],
      },
    ],
  },
]


