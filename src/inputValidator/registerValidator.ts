import { emailRegex } from "./emailRegex";

export const RegisterValidator = (userName:string, email:string) => {
  if (userName.length == 0) return "Digite seu usuario"

  if (userName.trim().length < 4) return "Usuario deve ser maior que 4 caracteres"

  if (userName.includes("@")) return "O caracter '@' não é permitido no nome de usuário";

  if (email.length != 0){
    const isValid = emailRegex.test(email);

    if (!isValid) return "Formato de email inválido"
  }

  return null;
}


