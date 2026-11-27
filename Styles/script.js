/*
Descricao: Situação de Aprendizagem 01 
nome_arquivo: Styles
nome_exercicio: Criação loja virtual - Estilos da Página de Perfil
nome_aluno: Junio Henrique
email_aluno: junio.henrique@aluno.cps.sp.gov.br
turma: WEBI-ISW028-A
*/


const inputFoto = document.getElementById("foto-perfil");
const previewImagem = document.getElementById("preview-imagem");

inputFoto.addEventListener("change", function () {

    const arquivo = this.files[0];

    if (arquivo) {

        const leitor = new FileReader();

        leitor.onload = function (evento) {
            previewImagem.src = evento.target.result;
            previewImagem.style.display = "block";
        };

        leitor.readAsDataURL(arquivo);
    }
});
