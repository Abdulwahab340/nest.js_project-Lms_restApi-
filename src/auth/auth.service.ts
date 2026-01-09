import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { access } from 'fs';
import { LoginDto } from './dto/loginUser.dto';

@Injectable()
export class AuthService {
 constructor(private readonly userService: UserService,  private readonly jwtService: JwtService,) {}

    async registerUser(registerUserDto:RegisterDto) {
        console.log('RegisterDto',registerUserDto);
       const saltRounds = 10;
        const hash = await bcrypt.hash(registerUserDto.password, saltRounds);
        
        // LOGIC FOR USER REGISTER    
        // 1.check if email already exists
        // 2.hash the password
        // 3.store the user in the database 
        // 4.generate jwt token
        // 5.Send token in response
   const user=await this.userService.createUser({...registerUserDto,password:hash});

// only for test purpose we make it role student
  const payload = { sub: user._id, role: 'student' };

   const token = await this.jwtService.signAsync(payload);
    console.log(token);
          return {access_token:token}; ;
       
}




// for login regsiter logic



  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
// only for test purpose we make it role admin
    const payload = {
      sub: user._id,
      email: user.email,
      role : 'admin'
    };

    const token = await this.jwtService.signAsync(payload);
    console.log(token);
          return {access_token:token}; 
       }
  }


