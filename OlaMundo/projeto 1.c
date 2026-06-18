#include <stdio.h>

int main(){
    char Estado_A[50];
    char Estado_B[50];
    char Nome_da_cidade_A01[50];
    char Nome_da_cidade_B02[50];
    int Populacao_A;
    int Populacao_B;
    float Area_A;
    float Area_B;
    float PIB_A;
    float PIB_B;
    int quantiade_de_pontos_turisticos_A;
    int quantiade_de_pontos_turisticos_B;

    printf("Digite o nome do estado A: \n");
    scanf("%s", Estado_A);

    printf("Digite o nome do estado B: \n");
    scanf("%s", Estado_B);

    printf("Digite o nome da cidade A01: \n");
    scanf("%s", Nome_da_cidade_A01);

    printf("Digite o nome da cidade B02: \n");
    scanf("%s", Nome_da_cidade_B02);

    printf("Digite a população do estado A: \n");
    scanf("%d", &Populacao_A);

    printf("Digite a população do estado B: \n");
    scanf("%d", &Populacao_B);

    printf("Digite a área do estado A: \n");
    scanf("%f", &Area_A);

    printf("Digite a área do estado B: \n");
    scanf("%f", &Area_B);

    printf("Digite o PIB do estado A: \n");
    scanf("%f", &PIB_A);

    printf("Digite o PIB do estado B: \n");
    scanf("%f", &PIB_B);

    printf("Digite a quantidade de pontos turísticos do estado A: \n");
    scanf("%d", &quantiade_de_pontos_turisticos_A);

    printf("Digite a quantidade de pontos turísticos do estado B: \n");
    scanf("%d", &quantiade_de_pontos_turisticos_B);

    printf("Estado A: %s - Cidade A01: %s - População: %d - Área: %.2f - PIB: %.2f - Pontos Turisticos : %d\n", Estado_A, Nome_da_cidade_A01, Populacao_A, Area_A, PIB_A, quantiade_de_pontos_turisticos_A);
    printf("Estado B: %s - Cidade B02: %s - População: %d - Área: %.2f - PIB: %.2f - Pontos Turisticos : %d\n", Estado_B, Nome_da_cidade_B02, Populacao_B, Area_B, PIB_B, quantiade_de_pontos_turisticos_B);
    


    return 0;






}