export class User {
  Id: string;
  Email: string;
  FullName: string;

  constructor(id: string, email: string, fullName: string) {
    this.Id = id;
    this.Email = email;
    this.FullName = fullName;
  }
}
