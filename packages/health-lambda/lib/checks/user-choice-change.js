/* eslint-disable no-console */

import fetch from 'node-fetch';

import {BACK_END_URL} from '@datawallet/constants/urls';

const Authorization =
  'Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6IjAwZmJmNjI2LTgyZmbigKZAZGVtby5jb20iLCJwaG9uZSI6Iis0OTE1NzMwNzA3MjA3IiwiaXNzIjoiMDAwMDAwMDAtMDAwMC0wMDAwLTAwMDAtMDAwMDAwMDAwMDAwIiwic3ViIjoiMDBmYmY2MjYtODJmZi00NjE4LWE2ZmEtYzZiOGUxODg0Y2RkIn0.NekiekCZSyvCCDF8I1buMXsZ14KKJU5Vp-hblMr1j9XwlVz5uMC3MLyWeYdnQ72_wpH279_cCv5wJv_UbsH7cMiUlf6u3JCx3eRIVTNGa4ONyyOGe96ogB-5IOVKaAe-Jie-Vf_fl5Mn32qpIA8sAzTg68hWIyknfnA0-MaqwX_tAjrErYiVIVXN1nR6Li1k5umOcOtyG9sDn6fJqZBswunr_c5or2Ps1VpHG6br-c4tmBUzr4GCiWyMP6zPh-lPfsNo2L8PifmOR50KPZyZ9qodHOcL-qB4rrSI9XOR3Hk0wsHEvzn1MhBmnwKEMk8o4AI14RINbO6XwqtmXd4V6Cok5WEm9ueOKK2rOb7HF3IAkym0ZEJ5CchLweD4_omQmQDWc4HDWkjPYiDM_ouyC1u_3-dnOecohPuotGScJIQF-vePojvpwkeZ-Fq8eB-ECzImdpK8da9t2wpR8rR9Kyb4y15Be92T6mKq20e3uMkTeFZpgMOp3p2524tq3DApP8j3zJdWn49ijgpvknrqFC8lEZAyd2XMLAsVfzNs1wt8tdXkj2IwZEHKyXWBXm4sj32IVrHSNvkwo-rF-pdVXTmZbVN61vDBDj_1QEHAkd72hFk43CGxqpkIk6-5KNxwCTuAtRpv0mtSP1AAWSyrFpacMMKTVzq-CyNsGnHig7A';

const get = path =>
  fetch(BACK_END_URL + path, {
    method: 'get',
    headers: {
      'content-type': 'application/json',
      Authorization,
    },
  }).then(x => x.json());

const post = (path, body) =>
  fetch(BACK_END_URL + path, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      Authorization,
    },
    body: JSON.stringify(body),
  }).catch(e => console.log(e));

export default async function userChoiceChangeCheck() {
  const {id: userId} = await post('/users/login').then(x => x.json());

  const [useCase] = await get('/use-cases');
  if (useCase.isOptedIn) {
    await post(`/choices/${userId}/opt-out-from-use-cases`, {
      useCases: [{id: useCase.id, publicId: useCase.publicId}],
    });
  } else {
    await post(`/choices/${userId}/opt-in-to-use-cases`, {
      useCases: [{id: useCase.id, publicId: useCase.publicId}],
    });
  }

  // todo: add blockchain checks
  const useCases = await get('/use-cases');
  const updatedUseCase = useCases.find(uc => uc.id === useCase.id);

  if (updatedUseCase.isOptedIn === useCase.isOptedIn) {
    return `unable to change user choice, opted in value is ${
      updatedUseCase.isOptedIn
    } but expected ${!useCase.isOptedIn}`;
  }
  return null;
}
