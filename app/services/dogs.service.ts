import { Injectable } from '@angular/core';
import { Dog } from '../models/dog';

@Injectable({ providedIn: 'root' })
export class DogsService {
  private dogs: Dog[] = [
    {
      id: 1,
      name: 'Labrador Retriever',
      image: 'assets/dogs/labrador.jpg',
      lifeSpan: '10–12 años',
      description: 'Amable, inteligente y muy popular como perro de familia.'
    },
    {
      id: 2,
      name: 'German Shepherd',
      image: 'assets/dogs/germanshepherd.jpg',
      lifeSpan: '9–13 años',
      description: 'Trabajador, leal y protector; excelente para entrenamiento.'
    },
    {
      id: 3,
      name: 'Golden Retriever',
      image: 'assets/dogs/golden.jpg',
      lifeSpan: '10–12 años',
      description: 'Dulce, sociable y juguetón; ideal para niños.'
    },
    {
      id: 4,
      name: 'Poodle',
      image: 'assets/dogs/poodle.jpg',
      lifeSpan: '12–15 años',
      description: 'Muy inteligente e hipoalergénico; excelente para trucos.'
    },
    {
      id: 5,
      name: 'Bulldog',
      image: 'assets/dogs/bulldog.jpg',
      lifeSpan: '8–10 años',
      description: 'Cariñoso y tranquilo; apariencia robusta y corazón tierno.'
    }
  ];

  getAll(): Dog[] {
    return this.dogs;
  }

  getById(id: number): Dog | undefined {
    return this.dogs.find(d => d.id === id);
  }
}
