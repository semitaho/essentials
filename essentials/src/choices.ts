
type Role = 'Admin' | 'Role' | 'Viewer';

type UserSimple = {
  name: string
}

let possibleResults: [-1 | 1, number];

possibleResults = [-1,4];


function access(role: Role, user: UserSimple) {

}

access("Admin", { name: 'hei'});