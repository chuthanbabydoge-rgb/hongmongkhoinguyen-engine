module.exports = {
  collections: {
    users: [
      {
        id: 'user-1',
        username: 'demo',
        email: 'demo@hongmongkhoinguyen.local',
        password: 'demo',
        name: 'Nova',
        role: 'player'
      },
      {
        id: 'user-2',
        username: 'admin',
        email: 'admin@hongmongkhoinguyen.local',
        password: 'admin',
        name: 'Orion',
        role: 'admin'
      }
    ],
    worlds: [
      { id: 'world-1', name: 'Demo World', description: 'A starter demo world' }
    ]
  }
};
