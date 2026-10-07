import { AbilityBuilder, createMongoAbility } from '@casl/ability';


export function defineAbilityFor(user:any,permisison:any) {
  const { can, cannot, build } = new AbilityBuilder(createMongoAbility)
console.log(user,"fh");
  can("read", "all");
  can("create", "profile");

  if (user.role === "Admin") {
   for (const permission of permisison) {
    console.log(permission);
    can(permission.action, permission.resource);
   }
  }
  if (user.role === "manager") {
    can("manage", "article");
  }
  if (user.isAuthorised) {
    can("update", "profile");
    can(["create", "update"], "article");
    cannot("create", "profile");
  }

  return build()
};