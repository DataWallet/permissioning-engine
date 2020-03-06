import {userChoiceDpgSale, userChoiceUseCase} from '../services/choices';

// eslint-disable-next-line import/prefer-default-export
export const routes = {
  'POST /:userId/opt-out-from-use-cases': async (req, res) => {
    const {
      params: {userId},
      user: {companyId, email},
      body: useCases,
      traceId,
    } = req;

    if (!useCases || !Array.isArray(useCases) || !useCases.length) {
      throw new Error('Malformed `useCases` (must be array with length > 0');
    }

    await userChoiceUseCase({
      optIn: false,
      userId,
      companyId,
      email,
      useCases,
      traceId,
    });

    res.status(201).send();
  },
  'POST /:userId/opt-in-to-use-cases': async (req, res) => {
    const {
      params: {userId},
      user: {companyId, email},
      body: useCases,
      traceId,
    } = req;

    if (!useCases || !Array.isArray(useCases) || !useCases.length) {
      throw new Error('Malformed `useCases` (must be array with length > 0');
    }

    await userChoiceUseCase({
      optIn: true,
      userId,
      companyId,
      email,
      useCases,
      traceId,
    });

    res.status(201).send();
  },
  'POST /:userId/opt-out-from-dpg-sale': async (req, res) => {
    const {
      params: {userId},
      user: {companyId, email},
      body: businessCategories,
      traceId,
    } = req;

    if (
      !businessCategories ||
      !Array.isArray(businessCategories) ||
      !businessCategories.length
    ) {
      throw new Error(
        'Malformed `businessCategories` (must be array with length > 0',
      );
    }

    await userChoiceDpgSale({
      optIn: true,
      userId,
      companyId,
      email,
      businessCategories,
      traceId,
    });

    res.status(201).send();
  },
  'POST /:userId/opt-in-to-dpg-sale': async (req, res) => {
    const {
      params: {userId},
      user: {companyId, email},
      body: businessCategories,
      traceId,
    } = req;

    if (
      !businessCategories ||
      !Array.isArray(businessCategories) ||
      !businessCategories.length
    ) {
      throw new Error(
        'Malformed `businessCategories` (must be array with length > 0',
      );
    }

    await userChoiceDpgSale({
      optIn: true,
      userId,
      companyId,
      email,
      businessCategories,
      traceId,
    });

    res.status(201).send();
  },
};
