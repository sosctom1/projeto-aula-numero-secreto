#include <stdio.h>

    int main(){
        /*
        Incremento (++)
        Pré-incremento (++a)
        Pós-incremento (a++)
        Decremento (--)
        pré-decremento (--a)
        pós-decremento (a--)
        */

       int numero1 = 1, resultado;

       printf("Antes incremento: %d \n", numero1);
        
        //numero1 = numero1 +1;
        //numero1 += 1;
        //Pos incremento:
        //resultado = numero1;
        //numero++;

       resultado = numero1++;
       printf("Apos Pós-incremento - Numero1: %d \n", numero1, resultado);

        
        resultado = numero1++;
        printf("Apos Pré-incremento - Numero1: %d \n", numero1, resultado);
        //numero1 - numero1 -1;
        //numero -= 1;

       numero1--;
       printf("Apos decremento: %d \n", numero1); 


       resultado = numero1--;
       printf("Apos Pós-incremento - Numero1: %d \n", numero1, resultado);

       resultado = numero1--;
       printf("Apos Pré-incremento - Numero1: %d \n", numero1, resultado);
    }