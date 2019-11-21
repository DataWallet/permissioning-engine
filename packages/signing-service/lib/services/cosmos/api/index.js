import send from './send';

// request and retry
function get(url, tries) {
  while (tries) {
    try {
      return fetch(url).then(res => res.json());
    } catch (err) {
      if (--tries === 0) {
        throw err;
      }
    }
  }
}

export default class Cosmos {
  constructor(cosmosRestUrl, chainId, {retries = 4}) {
    if (!chainId || !cosmosRestUrl) {
      throw new Error('missing cosmosRestUrl or chainID');
    }

    this.url = cosmosRestUrl;
    this.chainId = chainId;
    this.retries = retries;
  }

  async getAccount(address) {
    const emptyAccount = {
      sequence: `0`,
      accountNumber: `0`,
    };

    try {
      const res = await get(`${this.url}/auth/accounts/${address}`);
      const {sequence, account_number} =
        (res.result && res.result.value) || emptyAccount;
      return {
        sequence,
        accountNumber: account_number,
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

    const {hash, included} = await send(
      {gas, gasPrices, memo},
      messages,
      signer,
      this.url,
      this.chainId,
      accountNumber,
      sequence,
    );

    return {
      hash,
      sequence,
      included,
    };
  }
}

export {createSignedTransaction} from './send';
export {createSignMessage} from './signature';
