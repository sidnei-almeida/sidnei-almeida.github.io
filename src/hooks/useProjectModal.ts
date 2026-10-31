import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

export const PROJECT_QUERY_PARAM = 'project';

/**
 * The project detail modal is driven by the `?project=<id>` search param so it
 * works from any page, survives refresh, is shareable, and closes on Back.
 */
export function useProjectModal() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeId = searchParams.get(PROJECT_QUERY_PARAM);

  const openProject = useCallback(
    (id: string) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set(PROJECT_QUERY_PARAM, id);
          return next;
        },
        { preventScrollReset: true },
      );
    },
    [setSearchParams],
  );

  const replaceProject = useCallback(
    (id: string) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set(PROJECT_QUERY_PARAM, id);
          return next;
        },
        { replace: true, preventScrollReset: true },
      );
    },
    [setSearchParams],
  );

  const closeProject = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete(PROJECT_QUERY_PARAM);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  }, [setSearchParams]);

  return { activeId, openProject, replaceProject, closeProject };
}
