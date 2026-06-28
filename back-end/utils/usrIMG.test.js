const usrIMG = require('./usrIMG');

describe('Función usrIMG', () => {

    test ('Debe generar una URL correcta para un nombre simple', () => {
        const nombre = 'Nombroncio Ejemploncio';
        const expectedUrl = 'https://ui-avatars.com/api/?background=random&name=Nombroncio%Ejemploncio';
        expect(usrIMG(nombre)).toBe(expectedUrl);
    });
    
    test('Debe codificar caracteres especiales correctamente', () => {
        const nombre = 'José & Ana';
        const expectedUrl = 'https://ui-avatars.com/api/?background=random&name=Jos%C3%A9%20%26%20Ana';
        expect(usrIMG(nombre).toBe(expectedUrl));
    })
})