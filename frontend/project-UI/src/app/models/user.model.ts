export class User {
    userId: number = 0;
    firstName: string = "";
    lastName: string = "";
    username: string = "";
    password: string = "";
    email: string = ""
    globalRoleId: number = 0
}

export interface GlobalRole
{
    id: number,
    name: string
}