set +x;

email="$(git config user.email)"
password="password"
companyId="GM"

curl http://localhost:3000/auth/register \
    -X POST \
    -d "{\"email\": \"$email\", \"password\": \"$password\", \"companyId\": \"$companyId\"}" \
    -H "Content-Type: application/json" && echo;