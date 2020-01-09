import fetch from 'node-fetch';
import send from './send';

export default class Cosmos {
  constructor(cosmosRestUrl, chainId) {
    if (!chainId || !cosmosRestUrl) {
      throw new Error('missing cosmosRestUrl or chainID');
    }

    this.url = cosmosRestUrl;
    this.chainId = chainId;
  }

  async getAccount(address) {
    const emptyAccount = {
      sequence: 0,
      accountNumber: 0,
    };

    try {
      const res = await fetch(`${this.url}/auth/accounts/${address}`).then(x =>
        x.json(),
      );
      const {sequence, account_number: accountNumber} =
        (res.result && res.result.value) || emptyAccount;
      return {
        sequence,
        accountNumber,
      };
    } catch (e) {
      if (
        e.response &&
        (e.response.data.includes(`account bytes are empty`) ||
          e.response.data.includes(`failed to prove merkle proof`))
      ) {
        return emptyAccount;
      }
      throw e;
    }
  }

  /*
   * message: object
   * signer: async (signMessage: string) => { signature: Buffer, publicKey: Buffer }
   */
  async send(senderAddress, {gas, gasPrices, memo}, messages, signer) {
    const {sequence, accountNumber} = await this.getAccount(senderAddress);

    return send(
      {gas, gasPrices, memo},
      messages,
      signer,
      this.url,
      this.chainId,
      accountNumber,
      sequence,
    );
  }
}

export {createSignedTransaction} from './send';
export {createSignMessage} from './signature';
