set +x;

email="$(git config user.email)"
password="password"
companyId="GM"

response=$(curl http://localhost:5001/auth/register \
    -X POST \
    -d "{\"email\": \"$email\", \"password\": \"$password\", \"companyId\": \"$companyId\"}" \
    -H "Content-Type: application/json" \
    --write-out %{http_code} --silent --output /dev/null)

if [ $response -eq 000 ]; then
    echo "Couldnt create user. Are you sure \`dashboard-server\` is running?";
    exit 1;
fi