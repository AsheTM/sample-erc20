import { TEnvironment } from "./environment.type";

import abi from '../assets/abi.json';


export const environment: TEnvironment = {
  production: true,
  configuration: {
    core: {
      chainId: 0xaa36a7
    },
    shared: {
      abi,
      addressContract: process.env.NG_APP_CONTRACT_ADDRESS,
      networkId: 0xaa36a7
    }
  }
};
