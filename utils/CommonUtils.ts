import cryptoJs from 'crypto-js';
import process from 'process';

export default class CommonUtils {

  private secretKey: string;

  /**
   * Initilizing secretKey
   */
  constructor(){
    //this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";
    if(process.env.SECRET_KEY){
      this.secretKey = process.env.SECRET_KEY;
    } else {
      throw new Error("Please provide Secret Key while starting execution.");
    }
  }

  /**
   * Provide Encrypted Data from String
   * @param data 
   * @returns 
   */
  public encryptData(data: string){
    const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
    console.log("Encrypted Data: ", encryptedData);
    return encryptedData;
  }

  /**
   * Provide Decrypted Data from Encrypted String
   * @param encryptedData 
   * @returns 
   */
  public decryptData(encData: string){
    const decryptedData = cryptoJs.AES.decrypt(encData, this.secretKey).toString(cryptoJs.enc.Utf8);
    return decryptedData;
  }

}