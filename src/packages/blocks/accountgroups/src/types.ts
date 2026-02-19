// Customizable Area Start

// Types for fetch_accounts endpoint
export interface AccountAttributes {
  full_name: string;
  role: string;
  email?: string;
  password?: string;
  date_created?: string;
  profile_status?: string;
  gender?: string;
  date_of_birth?: string;
  institution?: string;
  summary?: string;
  school_admin?: string;
  grade_id?: string;
  course?: string;
  full_phone_number?: string;
  image?:string;
  teacher_id?: string;
}

export interface Account {
  isSelected: boolean;
  id: string;
  attributes: AccountAttributes;
}

// Types for groups endpoint
export interface GroupAccount {
  isSelected: boolean;
  id: number;
  first_name: string;
  last_name: string;
}

interface GroupAttributes {
  name: string;
  accounts: GroupAccount[];
}

export interface Group {
  id: string;
  attributes: GroupAttributes;
}

// Customizable Area End