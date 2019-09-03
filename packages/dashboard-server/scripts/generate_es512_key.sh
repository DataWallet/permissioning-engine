DOTENV=.env
if ! test -f $DOTENV; then
    cp .env-template $DOTENV;
fi

# ES512
PRIVATE_KEY=ecdsa-p521-private.pem
if test -f "$PRIVATE_KEY"; then
    echo "$PRIVATE_KEY exist, aborting."
    exit 0;
fi

# private key
openssl ecparam -genkey -name secp521r1 -noout -out $PRIVATE_KEY
# public key
openssl ec -in $PRIVATE_KEY -pubout -out ecdsa-p521-public.pem
