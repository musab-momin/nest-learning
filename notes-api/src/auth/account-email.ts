
import lodash from "lodash";
import { normalize } from "path";

const { isString } = lodash;

export function accountEmail(req: { body?: { email?: unknown } }): string {
  const email = req.body?.email;
  return isString(email)? normalize(email) : '';
}
