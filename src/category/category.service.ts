import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class CategoryService {
  private categoryArray = [
    {
      id: 1,
      name: 'phone',
    },
    {
      id: 2,
      name: 'IPhone',
    },
    {
      id: 3,
      name: 'Mac Book',
    },
    {
      id: 4,
      name: 'laptop',
    },
    {
      id: 5,
      name: 'computer',
    },
  ];

  private nextId = 6; // starts after your last demo ID (5)

  getAll() {
    return this.categoryArray;
  }

  getCategoryWithId(id: number) {
    const cat = this.categoryArray.find((c) => c.id === id);
    if (!cat) throw new NotFoundException('Category Not Found.');
    return cat;
  }

  removeCate(id: number) {
    this.categoryArray = this.categoryArray.filter((c) => c.id !== id);
    return 'Category Removed Succesfull.';
  }

  createCategory(data: { name: string }) {
    // fix: string not any
    const newCategory = {
      id: this.nextId++, // use incrementing ID, not Date.now()
      ...data,
    };

    this.categoryArray.push(newCategory);

    return 'New Category has been added.';
  }

  updateCategory(id: number, data: { name: string }) {
    const catIndex = this.categoryArray.findIndex((c) => c.id === id);
    if (catIndex === -1)
      throw new NotFoundException('Category NotFound cannnot Be update');
    this.categoryArray[catIndex] = { id, ...data };
    return 'Category Data Has been updated';
  }
}
