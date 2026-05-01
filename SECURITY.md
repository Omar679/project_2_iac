# Security Policy

## Required Secrets for GitHub Actions

To use the CI/CD workflow, you need to set up the following secrets in your GitHub repository:

### Docker Hub Credentials
- `DOCKER_USERNAME`: Your Docker Hub username
- `DOCKER_PASSWORD`: Your Docker Hub password or access token

### Server Access (for deployment)
- `SSH_PRIVATE_KEY`: SSH private key to access your deployment server
- `SERVER_HOST`: Hostname or IP address of your server
- `SERVER_USERNAME`: Username to use for SSH connection

### Optional but Recommended
- You may also want to set up repository secrets for any additional configuration your application needs

## How to Set Up Secrets

1. Go to your GitHub repository
2. Click on "Settings" > "Secrets and variables" > "Actions"
3. Click "New repository secret"
4. Enter the secret name and value
5. Click "Add secret"

## Security Best Practices

- Use Docker Hub access tokens instead of your password when possible
- Use SSH keys with limited permissions for deployment
- Consider using deploy keys or GitHub App for read-only access to your repository
- Regularly rotate your secrets and access tokens
- Review audit logs for any suspicious activity

## Reporting Security Vulnerabilities

If you discover a security vulnerability in this project, please report it responsibly by opening a security advisory or contacting the maintainers directly.