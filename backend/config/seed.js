import bcrypt from 'bcryptjs';
import { userRepository } from '../repositories/userRepository.js';
import { propertyRepository } from '../repositories/propertyRepository.js';

export const seedDatabase = async () => {
  try {
    // Check if any users exist in the current database type
    const properties = await propertyRepository.find();
    if (properties.length > 0) {
      console.log('>>> Seeding Status: Database already has listings. Skipping seed.');
      return;
    }

    console.log('>>> Seeding Status: Empty database detected. Seeding demo listings...');

    // 1. Create Default Representative Agent
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const agent = await userRepository.create({
      username: 'agent_prop',
      email: 'agent@propspace.com',
      password: hashedPassword,
      name: 'Sarah Connor',
      phone: '+1 (555) 019-8800',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150'
    });

    const agentId = agent._id;

    // 2. Seed 3 Luxury Listings linked to Agent
    await propertyRepository.create({
      title: 'Sunset Glass Mansion overlooking Malibu',
      description: 'A modern glass architectural marvel overlooking the Pacific Ocean. Features an infinity pool, wrap-around balconies, private beach access, a professional chef kitchen, and intelligent voice-controlled home automation. Fully furnished with high-end designer pieces.',
      price: 9500,
      location: {
        city: 'Malibu',
        country: 'United States'
      },
      type: 'House',
      imageUrls: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
      ],
      author: agentId
    });

    await propertyRepository.create({
      title: 'Charming Studio near the Eiffel Tower',
      description: 'A cozy and historic studio apartment featuring tall French windows, original crown moldings, a decorative marble fireplace, and views of the Parisian skyline. Located in a safe residential street, steps away from bakery shops, boutiques, and subway access.',
      price: 1850,
      location: {
        city: 'Paris',
        country: 'France'
      },
      type: 'Studio',
      imageUrls: [
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80'
      ],
      author: agentId
    });

    await propertyRepository.create({
      title: 'Sky-High Loft Penthouse in Manhattan',
      description: 'A striking 2-bedroom loft apartment in the heart of mid-town Manhattan. Offers a private 400 sq ft rooftop deck, 12-foot exposed brick walls, premium appliances, central cooling, master bath suite, and 24/7 lobby concierge services.',
      price: 6400,
      location: {
        city: 'New York',
        country: 'United States'
      },
      type: 'Apartment',
      imageUrls: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
      ],
      author: agentId
    });

    console.log('>>> Seeding Status: Successfully seeded 3 default listings linked to representative agent.');
  } catch (error) {
    console.error('>>> Seeding Status: Failed seeding database:', error);
  }
};
