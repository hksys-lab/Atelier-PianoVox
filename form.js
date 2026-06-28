// ============================================
// FORMATAÇÃO AUTOMÁTICA DOS CAMPOS
// ============================================

// Formatar CPF automaticamente (000.000.000-00)
document.getElementById('cpf').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, ''); // Remove tudo que não é número
    
    if (valor.length <= 11) {
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = valor;
    }
});

// Formatar RG automaticamente (00.000.000-0)
document.getElementById('rg').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, ''); // Remove tudo que não é número
    
    if (valor.length <= 9) {
        valor = valor.replace(/(\d{2})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
        valor = valor.replace(/(\d{3})(\d{1})$/, '$1-$2');
        e.target.value = valor;
    }
});

// Formatar Telefone automaticamente (00) 00000-0000
document.getElementById('telefone').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, ''); // Remove tudo que não é número
    
    if (valor.length <= 11) {
        valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
        valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
        e.target.value = valor;
    }
});

// ============================================
// CALCULAR IDADE AUTOMATICAMENTE
// ============================================
document.getElementById('data_nascimento').addEventListener('change', function(e) {
    let dataNascimento = new Date(e.target.value);
    let hoje = new Date();
    
    // Calcular a idade
    let idade = hoje.getFullYear() - dataNascimento.getFullYear();
    let mes = hoje.getMonth() - dataNascimento.getMonth();
    
    // Ajustar se ainda não fez aniversário este ano
    if (mes < 0 || (mes === 0 && hoje.getDate() < dataNascimento.getDate())) {
        idade--;
    }
    
    // Colocar a idade no campo
    document.getElementById('idade').value = idade;
});

// ============================================
// GERAR HORÁRIOS DISPONÍVEIS
// ============================================
document.getElementById('dia_aula').addEventListener('change', function(e) {
    let diaEscolhido = e.target.value;
    let selectHorario = document.getElementById('horario_aula');
    
    if (diaEscolhido) {
        // Verificar horários disponíveis no banco de dados
        verificarHorariosDisponiveis(diaEscolhido);
    } else {
        selectHorario.innerHTML = '<option value="">Selecione o dia primeiro</option>';
    }
});

// Função para buscar horários disponíveis
function verificarHorariosDisponiveis(dia) {
    let selectHorario = document.getElementById('horario_aula');
    let mensagemDiv = document.getElementById('mensagem_horario');
    
    // Mostrar mensagem de carregamento
    mensagemDiv.innerHTML = '⏳ Verificando horários disponíveis...';
    mensagemDiv.className = 'mensagem-info';
    
    // Fazer requisição AJAX para verificar horários ocupados
    fetch('php/verificar_horario.php?dia=' + dia)
        .then(response => {
            // Verificar se a resposta é OK
            if (!response.ok) {
                throw new Error('Erro na resposta do servidor');
            }
            return response.json();
        })
        .then(data => {
            console.log('Horários ocupados:', data.horarios_ocupados); // Para debug
            
            // Limpar o select
            selectHorario.innerHTML = '<option value="">Selecione um horário</option>';
            
            // Gerar todos os horários de 8h às 22h
            let horariosOcupados = data.horarios_ocupados || [];
            let horariosDisponiveis = 0;
            
            for (let hora = 8; hora <= 22; hora++) {
                let horario = hora.toString().padStart(2, '0') + ':00';
                
                // Verificar se o horário está ocupado
                if (!horariosOcupados.includes(horario)) {
                    let option = document.createElement('option');
                    option.value = horario;
                    option.textContent = horario;
                    selectHorario.appendChild(option);
                    horariosDisponiveis++;
                } else {
                    // Adicionar horário ocupado como desabilitado
                    let option = document.createElement('option');
                    option.value = horario;
                    option.textContent = horario + ' - Desculpe, mas este horário já está agendado';
                    option.disabled = true;
                    option.style.color = '#999';
                    selectHorario.appendChild(option);
                }
            }
            
            // Mostrar mensagem sobre disponibilidade
            if (horariosDisponiveis === 0) {
                mensagemDiv.innerHTML = '❌ Todos os horários estão ocupados neste dia. Escolha outro dia.';
                mensagemDiv.className = 'mensagem-info erro';
            } else {
                let horariosOcupadosCount = 15 - horariosDisponiveis; // Total de 15 horários (8h às 22h)
                mensagemDiv.innerHTML = '✅ ' + horariosDisponiveis + ' horário(s) disponível(is) neste dia!';
                if (horariosOcupadosCount > 0) {
                    mensagemDiv.innerHTML += ' (' + horariosOcupadosCount + ' já agendado(s))';
                }
                mensagemDiv.className = 'mensagem-info sucesso';
            }
        })
        .catch(error => {
            console.error('Erro completo:', error);
            mensagemDiv.innerHTML = '⚠️ Erro ao verificar horários. Tente novamente.';
            mensagemDiv.className = 'mensagem-info erro';
        });
}

// ============================================
// ENVIAR FORMULÁRIO
// ============================================
document.getElementById('formulario').addEventListener('submit', function(e) {
    e.preventDefault(); // Impedir envio padrão
    
    // Verificar se o horário selecionado não está ocupado
    let horarioSelecionado = document.getElementById('horario_aula').value;
    
    if (!horarioSelecionado) {
        alert('Por favor, selecione um horário disponível.');
        return;
    }
    
    // Coletar dados do formulário
    let formData = new FormData(this);
    
    // Mostrar mensagem de processamento
    let btnEnviar = document.querySelector('.btn-enviar');
    let textoOriginal = btnEnviar.textContent;
    btnEnviar.textContent = '⏳ Processando...';
    btnEnviar.disabled = true;
    
    // Enviar dados para o PHP
    fetch('php/processar.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Erro na resposta do servidor');
        }
        return response.json();
    })
    .then(data => {
        if (data.sucesso) {
            // Pegar os dados para a mensagem do WhatsApp
            let nome = document.getElementById('nome').value;
            let curso = document.getElementById('curso').value;
            let dia = document.getElementById('dia_aula').value;
            let horario = document.getElementById('horario_aula').value;
            let dataNascimento = document.getElementById('data_nascimento').value;
            let idade = document.getElementById('idade').value;
            let cpf = document.getElementById('cpf').value;
            let rg = document.getElementById('rg').value;
            let endereco = document.getElementById('endereco').value;
            let telefone = document.getElementById('telefone').value;
            let email = document.getElementById('email').value;
            
            // Formatar a data para exibição (DD/MM/AAAA)
            let partesData = dia.split('-');
            let dataFormatada = partesData[2] + '/' + partesData[1] + '/' + partesData[0];
            
            // Criar mensagem para o WhatsApp
            let mensagem = `Olá Atelier PianoVox! Eu sou ${nome}, e fiquei interessado(a) no curso ${curso}! Eu gostaria de marcar uma aula experimental no dia ${dataFormatada} às ${horario}.

Aqui estão meus dados para a ficha cadastral:
Nome: ${nome}
Data de nascimento: ${dataNascimento}
Idade: ${idade}
CPF: ${cpf}
RG: ${rg}
Endereço: ${endereco}
Telefone: ${telefone}
Email: ${email}

Comentário adicional: `;
            
            // Número do WhatsApp da escola
            let numeroWhatsApp = '5512981292381';
            
            // Codificar a mensagem para URL
            let mensagemCodificada = encodeURIComponent(mensagem);
            
            // Criar link do WhatsApp
            let linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
            
            // Redirecionar para o WhatsApp
            window.location.href = linkWhatsApp;
        } else {
            // Restaurar botão
            btnEnviar.textContent = textoOriginal;
            btnEnviar.disabled = false;
            
            // Mostrar erro
            alert('❌ ' + data.mensagem);
            
            // Se o erro for de horário ocupado, recarregar os horários
            if (data.mensagem.includes('horário')) {
                let dia = document.getElementById('dia_aula').value;
                verificarHorariosDisponiveis(dia);
            }
        }
    })
    .catch(error => {
        console.error('Erro:', error);
        btnEnviar.textContent = textoOriginal;
        btnEnviar.disabled = false;
        alert('Erro ao processar o formulário. Tente novamente.');
    });
});






