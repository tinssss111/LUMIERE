import type { UserAccount } from "../types/account";

export const mockUser: UserAccount = {
  _id: "6858d5404fba445bbd3bc687",
  username: "Luu Quang Vu",
  email: "vulq72@gmail.com",
  fullName: "Lưu Quang Vũ",
  phoneNumber: "0967237073",
  address: "Di An, Binh Duong",
  dateOfBirth: new Date(983318400000).toISOString(),
  gender: "Male",
  image: "https://1.bp.blogspot.com/--cwALLkjCmE/YGLZYq7VqvI/AAAAAAAArCw/4uWXNg5iBYQsblpvSO2UDHEG5NF4RYWtgCNcBGAsYHQ/s0/2d27fefccf755efa36a6ba7c9c8ff5db.jpeg",
  roleId: "507f1f77bcf86cd799439028",
  status: 1,
  registerDate: new Date(1750650480176).toISOString(),
  member: {
    memberId: "MEM760069",
    score: 5000000,
  },
  updatedAt: new Date(1750650480180).toISOString(),
  otpEnabled: false,
  totalSpending: 5000000,
};
