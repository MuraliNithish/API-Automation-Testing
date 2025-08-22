import { Login } from "../../types/Auth/login";
interface LoginData {
  email: string;
  password: string;
}
Cypress.Commands.add('apiLogin', () => {
  return cy.fixture<LoginData>('auth/login').then((data) => {
     const requestBody = {
      email: data.email,
      password: data.password,
    };
    cy.log('Request Body:', JSON.stringify(requestBody));
    return cy.request({
      method: 'POST',
      url: 'https://test.dteagritech.org/api/v1/auth/login',
      headers: {
        'Content-Type': 'application/json'
      },
      body: {
        email: data.email,
        password: data.password
      }
    }).then((res) => {
      expect(res.status).to.eq(200);
      const token = res.body.data.token;
      Cypress.env('authToken', token);
      // return cy.wrap(token);
      return token;
    });
  });
});
