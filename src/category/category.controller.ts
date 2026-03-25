import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { CategoryService } from './category.service';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  getCategoris() {
    return this.categoryService.getAll();
  }

  @Get(':id')
  getCategoryByid(@Param('id') id: String) {
    return this.categoryService.getCategoryWithId(Number(id));
  }

  @Post()
  createCategory(@Body() body: { name: string }) {
    return this.categoryService.createCategory(body);
  }

  @Patch(':id')
  updateCategory(@Param('id') id: string, @Body() body: { name: string }) {
    return this.categoryService.updateCategory(Number(id), body);
  }

  @Delete(':id')
  deleteCategory(@Param('id') id: string) {
    return this.categoryService.removeCate(Number(id));
  }
}
