import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose/dist/common/mongoose.decorators';

@Injectable()
export class UserService {
      constructor(@InjectModel(User.name) private userModel: Model<User>) {}
   async createUser(registerUserDto: RegisterDto) {


      try {
          return await this.userModel.create({
        fname: registerUserDto.fname,
        lname: registerUserDto.lname,
        email: registerUserDto.email,
        password: registerUserDto.password,
       });
         
      } catch (err:unknown) {
         console.log( err);
         const e = err as {code?:number};
         const DUPLICATE_KEY_CODE = 11000;
         if (e.code ===  DUPLICATE_KEY_CODE) {
            throw new ConflictException('Email already exists !');
         }
         throw err;
      }
       
     
    }

    async findByEmail(email: string) {
      return await this.userModel.findOne({ email });
    }

    async getUserById(id: string) {
      return await this.userModel.findById({ _id: id });
    }
}
