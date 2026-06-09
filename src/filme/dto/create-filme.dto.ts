import { IsString, IsNotEmpty, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFilmeDto {
  @ApiProperty({ example: 'Inception' })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({ example: 'Um ladrão que rouba segredos...' })
  @IsString()
  @IsNotEmpty()
  sinopse: string;

  @ApiProperty({ example: '14 anos' })
  @IsString()
  classificacao: string;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  @IsDateString()
  duracao: string;

  @ApiProperty({ example: 'Ficção Científica' })
  @IsString()
  genero: string;

  @ApiProperty({ example: 'Leonardo DiCaprio' })
  @IsString()
  elenco: string;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  @IsDateString()
  dataIniciaExibicao: string;

  @ApiProperty({ example: '2024-03-01T00:00:00.000Z' })
  @IsDateString()
  dataFinalExibicao: string;

  @ApiProperty({ example: 1 })
  cinemaId: number;
}