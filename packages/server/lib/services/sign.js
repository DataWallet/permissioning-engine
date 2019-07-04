import {signWithPrivatekey} from '@lunie/cosmos-keys';

export class SigningService {
  constructor({storageService}) {
    this.storageService = storageService;
  }

  async signRequest({data, user_id}) {
    const {publicKey, privateKey} = await this.storageService.get(user_id);
    // const signer = msg => {
    return signWithPrivatekey(msg, Buffer.from(privateKey, 'hex'));
    // return {
    //   signature,
    //   publicKey: Buffer.from(publicKey, 'hex'),
    // };
  }

  buildCosmosBody(expressRequest) {
    const {path, body} = expressRequest;
  }
}
