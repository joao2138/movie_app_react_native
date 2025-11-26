import { emailRegex } from "./emailRegex";

export const LoginValidator = (userName:string, password:string) => {
  if (userName.length == 0) return "Digite seu usuario"

  if (userName.trim().length < 4) return "Usuario deve ser maior que 4 caracteres"

  if (userName.includes("@")){
    const isValid = emailRegex.test(userName);

    if (!isValid) return "Formato de email inválido"
  }

  if (password.length == 0) return "Insira sua senha"

  if (password.length < 8) return "A senha deve ter no minimo 8 caracteres"

  return null;
}


