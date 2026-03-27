/// <reference types="cypress"/>

let token
beforeEach(() => {
    cy.geraToken('admin@biblioteca.com', 'admin123').then(tkn => {
        token = tkn
    })
});

describe('Get - Teste de API - Gestão de Usuários', () => {


    it('Deve listar usuários com sucesso', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.users).to.be.an('array')

        })

    });

    it('Deve validar propriedades de um usuário', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.users[0]).to.have.property('id')
            expect(response.body.users[0]).to.have.property('name')
            expect(response.body.users[0]).to.have.property('email')

        })

    });

    it('Deve validar um usuário com sucesso buscando por ID', () => {
        cy.api({
            method: 'GET',
            url: 'users/2',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body).to.have.property('id')
            expect(response.body).to.have.property('name')
            expect(response.body).to.have.property('email')
        })

        it('Deve listar usuário com sucesso usando filtro - parametros', () => {
            cy.api({
                method: 'GET',
                url: 'users',
                headers: { 'Authorization': token },
                qs: {
                    page: 1,
                    limit: 20,
                    search: 'Usuário'
                }
            }).should(response => {
                expect(response.status).to.equal(200)

            })

        });

    });

});

describe('Post - Teste de API - Gestão de Usuários', () => {

    it('Deve cadastrar um usuário com sucesso', () => {
        let email = `cleciacarla${Date.now()}@email.com`
        cy.api({
            method: 'POST',
            url: 'users',
            body: {
                "name": "clecia carla",
                "email": email,
                "password": "senha123"
            }
        }).should(response => {
            expect(response.status).to.equal(201)
            expect(response.body.message).to.equal('Usuário criado com sucesso.')
        })

    });

    it('Deve validar um usuário cadastrado com email inválido', () => {
        cy.api({
            method: 'POST',
            url: 'users',
            body: {
                "name": "cleciaa gata",
                "email": "cleciagataaaemail.com",
                "password": "senha123"
            },
            failOnStatusCode: false
        }).should(response => {
            expect(response.status).to.equal(400)
            expect(response.body.message).to.equal('Formato de email inválido.')

        })
    });

});

describe('PUT - Teste de API - Gestão de Usuários', () => {

    it('Deve atualizar um usuário com sucesso', () => {
        cy.api({
            method: 'PUT',
            url: 'users/20',
            headers: { 'Authorization': token },
            body: {
                "name": "Diego vieira",
                "email": "Diego.silva@email.com",
                "password": "novaSenha123"
            }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.message).to.equal('Usuário atualizado com sucesso.')
        })

    });

    it('Deve atualizar usuário com sucesso - De forma dinâmica', () => {
        let email = `vieira01${Date.now()}@email.com`
        cy.cadastrarUsuario('Diego Silva', email, 'senha1232').then(userId => {
            cy.api({
                method: 'PUT',
                url: 'users/' + userId,
                headers: { 'Authorization': token },
                body: {
                    "name": "Diego vieira",
                    "email": email,
                    "password": "novaSenha123"
                }
            }).should(response => {
                expect(response.status).to.equal(200)
                expect(response.body.message).to.equal('Usuário atualizado com sucesso.')
            })


        })

    });

});

describe('DELETE - Teste de API - Gestão de Usuários', () => {
    it.skip('Deve excluir um usuário com sucesso', () => {
        cy.api({
            method: 'DELETE',
            url: 'users/53',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.message).to.equal('Usuário removido com sucesso.')

        })
    });

    it('Deve excluir um usuário com sucesso - De forma dinâmica', () => {
        cy.cadastrarUsuario('Diego silva para deletar', 'email@deletar.com', 'senha1232').then(userId => {
            cy.api({
                method: 'DELETE',
                url: `users/${userId}`,
                headers: { 'Authorization': token }
            }).should(response => {
                expect(response.status).to.equal(200)
                expect(response.body.message).to.equal('Usuário removido com sucesso.')
            })
        })

    });
});

