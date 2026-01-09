import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from './schemas/course.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose/dist/common/mongoose.decorators';

@Injectable()
export class CourseService {
  
   constructor(@InjectModel(Course.name) private courseModel: Model<Course>) {}


 async create(createCourseDto: CreateCourseDto) {
  return await this.courseModel.create({
      name: createCourseDto.name,
      description: createCourseDto.description,
      level: createCourseDto.level,
      price: createCourseDto.price,
   });
  
  }

  findAll() {
    return `This action returns all course`;
  }

  async findOne(id: string) {
    return await this.courseModel.findOne({ _id: id });
  }

  update(id: string, updateCourseDto: UpdateCourseDto) {
    return this.courseModel.findByIdAndUpdate(id, updateCourseDto, { new: true });
  }

  remove(id: string) {
    return this.courseModel.findByIdAndDelete(id);
  }
}
