'use server'

import * as HaystackAuth from './index.js';
import {cookies} from 'next/headers';

type AuthHeader = {
  Authorization: string
};

type AuthError = {
  errorType: string,
  errorMsg: string
};

export async function getScramToken(formData: FormData) {
  const username: string = formData.get("username") as string;
  const password: string = formData.get("password") as string;

  let user = new HaystackAuth.AuthClientContext(process.env.SKYSPARK_HOST  + 'sys/', username, password, false);
      
  try {
    let authHeader: any = await new Promise((resolve, reject) => {
      user.login(
        (authHeader: AuthHeader) => {
          resolve(authHeader)
        },
        (errorMsg: string) => {
          let authError: AuthError = {
            errorType: "scram error",
            errorMsg: errorMsg
          }
          reject(authError) 
        }
      );
    });
  
    const tokenVal = authHeader["Authorization"].split("=")[1];
    console.log("Success: Authorization: " + tokenVal);
    cookies().set("ssToken", tokenVal);

  } catch (authError: any) {
    console.log("Failed: ");
    console.log(authError);
  }

}
