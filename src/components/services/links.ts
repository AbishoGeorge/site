import { serviceById } from '../../content/services';

/** Every service has its own page at /services/<id>/. */
export const SERVICE_PATH = /^\/services\/([^/]+)\/?$/;
export const pathToService = (id: string) => `/services/${id}/`;

export function serviceIdFromPath(path: string) {
  const id = SERVICE_PATH.exec(path)?.[1];
  return id && serviceById(id) ? id : undefined;
}
