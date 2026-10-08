import { createMongoAbility } from "@casl/ability";

export const ability = createMongoAbility();

export function updateAbility(
  permissions: { page: { page_name: string }; permission: { ptype: string } }[],
) {
  const rules = permissions.map(({ page, permission }) => ({
    action: permission.ptype,
    subject: page.page_name,
  }));

  ability.update(rules);
}
