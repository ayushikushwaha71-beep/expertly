const Expert = require('./models/Expert');
const Booking = require('./models/Booking');

const dummyExperts = [
  {
    name: 'Dr. Elena Vance',
    category: 'Cloud Architecture',
    experience: 12,
    rating: 4.9,
    bio: 'Expert in scalable cloud solutions and modern architecture.',
    profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFHtEV9v1WRQ7DBUeT94O5SvwG9panmokoXJVmzf4CpAxqM1MkwEk_kPAM1FjRlKciJUaS3b-agifgJsnq7Uz1ARZJ33U8gB_7LM1YVXrMmO4nn1vdZ_L1mJDQCyN9Edd2wFIAdSFy7nni6prckEFiLM8F0hM060oBKRXKlxtmv4234e88Gc8bFOvKlaw_pfuFfx-2LGR-3TpIKtQF5GkwzON0khJmqT7eY4R_AVoxiji_eDVR5YQiFg8TeGGrnhLizOVLVbaek4NE',
    availableSlots: [
      { date: '2026-05-10', times: ['10:00 AM', '11:00 AM', '02:00 PM'] },
      { date: '2026-05-11', times: ['09:00 AM', '01:00 PM', '03:00 PM'] }
    ]
  },
  {
    name: 'Sarah Jenkins',
    category: 'Product Design',
    experience: 8,
    rating: 5.0,
    bio: 'Passionate about creating user-centric designs with modern aesthetics.',
    profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLWjLq9xGPk4yi7cwpbTQhZV3DRRyT0PHhVwH4pZMr_1kgdvUQVxTQz3fG1odmYavMziIVX9-XGYyRB7MLFQ1YLu23yyAnoqXRDUopnwUDLk0__FbhZPlcPyPqXFSOinw9lQOHh03rA35M8fxzJ3yuqz7WXJLOwjQYhhMyBG6x32uuxeL5pjcGwvDAWAgQRiBP80TUbycRQIpALEeUpQe36rLgLrBiYn1cJ00WcNkxvunLPc8wiBxZd6pbIYipbqkWLvvINsH535XR',
    availableSlots: [
      { date: '2026-05-10', times: ['11:00 AM', '01:00 PM'] },
      { date: '2026-05-12', times: ['10:00 AM', '04:00 PM'] }
    ]
  },
  {
    name: 'Marcus Sterling',
    category: 'Market Strategy',
    experience: 15,
    rating: 4.8,
    bio: 'Helping startups and enterprises scale through data-driven marketing.',
    profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6nWDN4Zmj9p1wS0gSnitQBZzUAuZ2bzspDEEehWLKdeGNbVvvDdbmOn1TTmUX_sewbv47TkKF2VOafgZK2skmdCuD5X72mSg7PjreBrIQe3vf5tohhDNpsPeIUquF5WUx-rIJzBNSex1D1XgcvTUQVcMO0fz66J4UHVwipp9-qsI3eP4wsHrk_7n8UeQCrB-beJRbiIm5XAZoR1GhpacsD-L6aMGZeN_4ZRijvFFsDB2299U3WEQDXtFLNd5BPRRmiek2_WfEEYIh',
    availableSlots: [
      { date: '2026-05-11', times: ['09:00 AM', '02:00 PM', '04:00 PM'] }
    ]
  },
  {
    name: 'Leila Chen',
    category: 'Frontend Engineering',
    experience: 6,
    rating: 4.9,
    bio: 'Building performant web applications using React and modern tooling.',
    profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtYiIj6_jbdYeLEzyBU-jm0XxEvn9NbShs-GWhX5Br3Auty_HOOA13m4on1xPXcDweFsEhwGZpZRvgfFqNx0iWS-GMftThMXXMQg8ZA01gB0qOvaO0buxJaA4kauPe9Q_nO9oB0xm49iX1Agvu3ifqSWoH5cT0Tlrtgto2xaYT1FFsxVUowckx9gTWzZA-3f_xfZ_6KyIoQxYRADcng31GYMWMwYMJX9wy3tdVjxlEImE-vsjx_o06Q_xe8Oa6NHnduoISLAHY7XWc',
    availableSlots: [
      { date: '2026-05-10', times: ['10:00 AM', '11:00 AM'] },
      { date: '2026-05-13', times: ['01:00 PM', '03:00 PM'] }
    ]
  },
  {
    name: 'Arthur Knight',
    category: 'Machine Learning',
    experience: 10,
    rating: 4.7,
    bio: 'AI researcher specialized in deep learning and NLP models.',
    profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9KwfRCesxUAiJMx5EbpdquFpDmyd0JWuvwXWRvLGGYggF4cAkBooB6AESHCoLwOAfBlQoKs9ece76ry7vLuam_sJIH7jb1JSipBoWMj8nRWb7AdsR12BDkWu1w-CwXKmG7eEn0OUotFpGHkpdLNXkBvI0I5A5mQLhMyfQIOxTjjY38eLZJ0IheXyX4EtF7IMIsCDd4aH6xzqPUKBWBk0V-F1hUYq1drjiVdSEZeyPzg8xMV22OKCMiG0wWEatKg_b2Dla29hIdC-g',
    availableSlots: [
      { date: '2026-05-12', times: ['09:00 AM', '10:00 AM', '11:00 AM'] }
    ]
  },
  {
    name: 'Maya Sterling',
    category: 'Growth Marketing',
    experience: 9,
    rating: 5.0,
    bio: 'Growth hacker focused on user acquisition and retention strategies.',
    profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVWMdCjYD5bVcnPB22ajYel472gRw5Y56z8JExmZ6nZ2dXMLv16P0-reIuD4RAPUc1MGmOArUifUTPcMqUOH1EK7fzLrvQOQWrG0hjTDgpAFZR1nudb-R4b3Bb_XUfX5rlQ9hSDBEAFXaGzjIvzxnRjUzce0aXsq8loFoY4CHtAppZoo3G_hMuzYEL14GfR12yl6aTTw8yBU5wwVlQnuIyVZjqRZLV1q26NonZdpkAFBbw5QpKP4XF42MoVYB7RnOlLN71tJ4Gvcta',
    availableSlots: [
      { date: '2026-05-14', times: ['02:00 PM', '04:00 PM'] }
    ]
  }
];

const seedData = async () => {
  try {
    await Expert.deleteMany({});
    await Booking.deleteMany({});
    
    await Expert.insertMany(dummyExperts);
    console.log('Dummy experts seeded successfully into Memory DB!');
  } catch (err) {
    console.error(err);
  }
};

module.exports = seedData;
