export interface Student {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  creationDate: string;
  classes: string[];
}
export interface Teacher {
  id: string;
  fullName: string;
  email: string;
  institution: string;
  creationDate: string;
  classCount: string;
}
export interface Class {
  image: any;
  name: string;
}

export interface ClassesData {
  name: string;
  classes: Class[];
}

export interface UserInfo {
  id: string;
  name: string;
  pageNo: number;
}
