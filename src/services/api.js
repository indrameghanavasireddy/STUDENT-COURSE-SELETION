import { mockUsers } from '../utils/mockData';

export const authService = {
  login: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(u => u.email === email && u.password === password);
        if (user) {
          const { password, ...userWithoutPassword } = user;
          resolve(userWithoutPassword);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 500);
    });
  },

  register: async (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existingUser = mockUsers.find(u => u.email === userData.email);
        if (existingUser) {
          reject(new Error('Email already exists'));
        } else {
          const newUser = {
            id: Date.now(),
            ...userData,
            role: 'student',
            studentId: `S${String(Date.now()).slice(-3)}`
          };
          mockUsers.push(newUser);
          const { password, ...userWithoutPassword } = newUser;
          resolve(userWithoutPassword);
        }
      }, 500);
    });
  }
};

export const courseService = {
  getAllCourses: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([]), 300);
    });
  },

  getCourseById: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({}), 300);
    });
  }
};
