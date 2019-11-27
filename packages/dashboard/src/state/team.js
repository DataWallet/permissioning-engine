import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';
import Company from './company';

export function useTeam() {
  const {fetch, authenticated} = Authentication.useContainer();
  const {company} = Company.useContainer();
  const [members, setMembers] = useState([]);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && members.length) {
      setMembers([]);
    }
  }, [authenticated, members.length]);

  const fetchTeam = useCallback(async () => {
    if (!company || fetching) {
      return;
    }
    setFetching(true);

    try {
      const response = await fetch(`companies/users`);
      if (response.ok) {
        setMembers(await response.json());
      } else {
        const errResponse = await response.json();
        throw new Error(errResponse.error);
      }
    } finally {
      setFetching(false);
    }
  }, [fetch, fetching, company]);

  const inviteMember = useCallback(
    /**
     * @param {{
     * email: string
     * permissions: import('@datawallet/common/utils/admin-dashboard-roles').Permission[]
     * }}
     */
    async ({email, permissions}) => {
      const response = await fetch(`user/invite`, {
        method: 'POST',
        body: JSON.stringify({
          email,
          permissions,
        }),
      });
      if (response.ok) {
        await fetchTeam();
      } else {
        const errResponse = await response.json();
        throw new Error(errResponse.error);
      }
    },
    [fetch, fetchTeam],
  );

  const deleteMember = useCallback(
    /**
     * @param {{
     * id: string
     * }}
     */
    async ({id}) => {
      const response = await fetch(`user/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        await fetchTeam();
      } else {
        const errResponse = await response.json();
        throw new Error(errResponse.error);
      }
    },
    [fetch, fetchTeam],
  );

  const setPermissions = useCallback(
    /**
     * @param {{
     * id: string
     * permissions: import('@datawallet/common/utils/admin-dashboard-roles').Permission[]
     * }}
     */
    async ({id, permissions}) => {
      const response = await fetch(`user/${id}/permissions`, {
        method: 'PUT',
        body: JSON.stringify(permissions),
      });
      if (response.ok) {
        await fetchTeam();
      } else {
        const errResponse = await response.json();
        throw new Error(errResponse.error);
      }
    },
    [fetch, fetchTeam],
  );

  return {
    members,
    fetching,
    fetchTeam,
    inviteMember,
    deleteMember,
    setPermissions,
  };
}

const Team = createContainer(useTeam);
export default Team;
