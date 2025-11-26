export const RegisterPassValidator = (password:string, confirmPassword:string) => {
  if (password.length == 0) return "Digite uma senha";

  if (password.length < 8) return "A senha deve ter no minimo 8 caracteres";

  if (password != confirmPassword) return "As senhas não conferem";

  return null;
}