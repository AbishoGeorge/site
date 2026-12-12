import { serviceById, type ServiceId } from '../../content/services';

/** Every service has its own page at /services/<id>/. */
export const SERVICE_PATH = /^\/services\/([^/]+)\/?$/;
export { servicePath as pathToService } from '../../content/services';

export function serviceIdFromPath(path: string): ServiceId | undefined {
  const id = SERVICE_PATH.exec(path)?.[1];
  return id && serviceById(id) ? (id as ServiceId) : undefined;
}
