# set +x;

email="$(git config user.email)"
password="password"
companyId="GM"
server="http://localhost:5001"
frontend="http://localhost:1235"
sentence="EMAIL=$email and PASSWORD=$password"

response=$(curl $server/auth/register \
    -X POST \
    -d "{\"email\": \"$email\", \"password\": \"$password\", \"companyId\": \"$companyId\"}" \
    -H "Content-Type: application/json" \
    --write-out %{http_code} --silent --output /dev/null)

echo
echo
if [ $response -eq 000 ]; then
    echo "Couldnt create user. Are you sure \`dashboard-server\` is running?";
    exit 1;
elif [ $response -eq 204 ]; then
    echo "Created user with $sentence successfully!";
    echo "Login via $frontend/login"
else
    echo "Couldnt create user. But server is running, have you already ran that command?";
    echo "Try logging-in with $sentence :)"
fi
echo