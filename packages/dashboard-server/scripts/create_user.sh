# set -x;

name="$(git config user.name)"
email="$(git config user.email)"
password="password"
companyName="Datawallet"
server="http://localhost:5001"
frontend="http://localhost:1235"
sentence="EMAIL=$email and PASSWORD=$password"

response=$(curl $server/auth/register \
    -X POST \
    -d "{\
        \"name\": \"$name\", \
        \"email\": \"$email\", \
        \"password\": \"$password\", \
        \"companyName\": \"$companyName\"\
    }" \
    -H "Content-Type: application/json" \
    --write-out %{http_code} --silent --output /dev/null)

echo
echo
if [ $response -eq 000 ]; then
    echo "Couldnt create user. Are you sure \`dashboard-server\` is running?";
    echo
    exit 1;
elif [ $response -eq 204 ]; then
    echo "Created user with $sentence successfully!";
    echo "Login via $frontend/login"
    echo
else
    echo "Couldnt create user. But server is running, have you already ran that command?";
    echo "Try logging-in with $sentence :)"
    echo
    exit 1;
fi