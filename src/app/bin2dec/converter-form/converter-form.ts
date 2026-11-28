import { Component, computed, output, signal } from '@angular/core';
import { LengthCounter } from '../../components/length-counter/length-counter';
import { form, FormField } from '@angular/forms/signals';


interface BinaryData{
  binary: string;
}

interface Conversion{
  binary: string;
  dec: number;
}

@Component({
  selector: 'app-converter-form',
  imports: [LengthCounter, FormField],
  templateUrl: './converter-form.html',
  styleUrl: './converter-form.css',
})
export class ConverterForm {
  binaryModel = signal<BinaryData>({
    binary: ""
  });
  binaryForm = form(this.binaryModel);
  // Tamanho do número binário digitado no input
  inputLength = computed(() => this.binaryModel().binary.length);
  // Número binário convertido
  resultDec = signal<number>(0);
  // Diz se o numero binario e válido ou não
  binaryInvalid = signal(false);
  // Enviar o número binário e decimal convertidos
  newConversion = output<Conversion>();

  onConvert(event: Event){
    event.preventDefault();
    const regex = /^[01]{1,8}$/;
    // Número binário digitado no input
    const inputValue = (this.binaryModel().binary);
    // Verifica se o valor digitado no input tem algum caracter diferente de 0 e 1
    // Vai avaliar e retornar true ou false
    const verifyString = regex.test(inputValue);

    // Se o valor digitado tiver somente 0 e 1
    if(verifyString){
      // Converter o número binário em decimal
      const dec = parseInt(inputValue, 2);
      this.resultDec.set(dec);
      // Afirmar que o binário é válido
      this.binaryInvalid.set(false);
      // Envia o valor convertido para o componente pai
      this.newConversion.emit({ binary: this.binaryModel().binary, dec: this.resultDec()})
    }
    // Quando o input for uma string vazia
    // Para corrigir o bug quando apagamos os valores
    else if(inputValue === ""){
      // Afirmar que o binário é válido para não mostrar a mensagem de erro
      // Também modificamos decimal resultado para zero
      this.binaryInvalid.set(false);
      this.resultDec.set(0);
    }
    else{
      // Afirmar que o binário é inválido para mostrar a mensagem de erro
      this.binaryInvalid.set(true);
    }
  }

  // Limpar o resultado do número decimal quando removo todos número do input
  onCleanResultEmpty(event: Event){
    const inputValue = (event.target as HTMLInputElement).value;
    if(inputValue === ""){
      this.resultDec.set(0);
      this.binaryInvalid.set(false);
    }
  }

  // Remove a mensagem de erro quando o caracter inválido é removido
  onInvalidBinary(event: Event){

    // Só irá executar o resto quando tivermos mostrando a mensagem de erro
    if(!this.binaryInvalid()){
      return;
    }

    const inputValue = (event.target as HTMLInputElement).value;
    const regex = /^[01]{1,8}$/;
    const verifyString = regex.test(inputValue);

    if(verifyString){
      this.binaryInvalid.set(false);
    }
  }

  // Limpa o input para um string vazia, define o resultado para zero
  // e esconde a mensagem de erro caso esteja aparecendo
  onClean(){
    this.binaryForm().reset({
      binary: ""
    });
    this.resultDec.set(0);
    this.binaryInvalid.set(false);
  }
}
