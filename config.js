/* Configuração do sistema com a sua marca (nome, cores e logo em "marca"). Edite com cuidado: é JavaScript. */
window.ZB_CONFIG = {
 "id": "fisioterapia",
 "nome": "Clínica de Fisioterapia",
 "titulo": "Pacientes, sessões e evolução",
 "cor": "#0f766e",
 "descricao": "Agenda de sessões por fisioterapeuta, evolução do paciente, recibo e financeiro.",
 "entidades": [
  {
   "id": "pacientes",
   "nome": "Paciente",
   "plural": "Pacientes",
   "campos": [
    {
     "id": "nome",
     "rotulo": "Nome",
     "tipo": "texto",
     "obrig": true
    },
    {
     "id": "telefone",
     "rotulo": "Telefone / WhatsApp",
     "tipo": "tel"
    },
    {
     "id": "email",
     "rotulo": "E-mail",
     "tipo": "email"
    },
    {
     "id": "nascimento",
     "rotulo": "Data de nascimento",
     "tipo": "data",
     "exDias": [
      -22000,
      -6500
     ]
    },
    {
     "id": "diagnostico",
     "rotulo": "Diagnóstico / queixa",
     "tipo": "texto",
     "ex": [
      "Lombalgia",
      "Pós-operatório de joelho",
      "Tendinite no ombro",
      "Cervicalgia",
      "Entorse de tornozelo"
     ]
    },
    {
     "id": "convenio",
     "rotulo": "Convênio",
     "tipo": "sel",
     "opcoes": [
      "Particular",
      "Convênio A",
      "Convênio B"
     ]
    },
    {
     "id": "obs",
     "rotulo": "Observações",
     "tipo": "longo"
    }
   ],
   "colunas": [
    "nome",
    "telefone",
    "diagnostico",
    "convenio"
   ],
   "ordem": "nome",
   "exN": 10,
   "periodo": null
  },
  {
   "id": "servicos",
   "nome": "Serviço",
   "plural": "Serviços",
   "ordem": "nome",
   "periodo": null,
   "exN": 5,
   "campos": [
    {
     "id": "nome",
     "rotulo": "Serviço",
     "tipo": "texto",
     "obrig": true,
     "exFixo": [
      "Sessão de fisioterapia",
      "Avaliação",
      "RPG",
      "Pilates clínico",
      "Liberação miofascial"
     ]
    },
    {
     "id": "preco",
     "rotulo": "Preço",
     "tipo": "moeda",
     "obrig": true,
     "exFixo": [
      110,
      150,
      140,
      120,
      130
     ]
    },
    {
     "id": "duracao",
     "rotulo": "Duração",
     "tipo": "numero",
     "sufixo": "min",
     "exFixo": [
      50,
      60,
      50,
      50,
      50
     ]
    },
    {
     "id": "ativo",
     "rotulo": "Ativo",
     "tipo": "simnao",
     "padrao": true,
     "exProb": 1
    }
   ],
   "colunas": [
    "nome",
    "preco",
    "duracao",
    "ativo"
   ]
  },
  {
   "id": "equipe",
   "nome": "Profissional",
   "plural": "Equipe",
   "ordem": "nome",
   "periodo": null,
   "exN": 3,
   "campos": [
    {
     "id": "nome",
     "rotulo": "Nome",
     "tipo": "texto",
     "obrig": true
    },
    {
     "id": "funcao",
     "rotulo": "Função",
     "tipo": "texto",
     "exFixo": [
      "Fisioterapeuta",
      "Fisioterapeuta",
      "Pilates clínico"
     ]
    },
    {
     "id": "telefone",
     "rotulo": "Telefone",
     "tipo": "tel"
    },
    {
     "id": "comissao",
     "rotulo": "Comissão",
     "tipo": "numero",
     "sufixo": "%",
     "faixa": [
      30,
      50
     ]
    },
    {
     "id": "ativo",
     "rotulo": "Ativo",
     "tipo": "simnao",
     "padrao": true,
     "exProb": 1
    }
   ],
   "colunas": [
    "nome",
    "funcao",
    "telefone",
    "comissao",
    "ativo"
   ]
  },
  {
   "id": "agenda",
   "nome": "Sessão",
   "fem": true,
   "plural": "Sessões",
   "titulo": "paciente",
   "exN": 110,
   "ordem": "-data",
   "ordem2": "hora",
   "vista": "agenda",
   "campos": [
    {
     "id": "paciente",
     "rotulo": "Paciente",
     "tipo": "ref",
     "obrig": true,
     "ref": "pacientes"
    },
    {
     "id": "profissional",
     "rotulo": "Profissional",
     "tipo": "ref",
     "ref": "equipe"
    },
    {
     "id": "data",
     "rotulo": "Data",
     "tipo": "data",
     "obrig": true,
     "padrao": "hoje",
     "exDias": [
      -80,
      12
     ],
     "exHoje": 0.07
    },
    {
     "id": "hora",
     "rotulo": "Horário",
     "tipo": "hora",
     "obrig": true,
     "ex": [
      "08:00",
      "08:50",
      "09:40",
      "10:30",
      "11:20",
      "13:30",
      "14:20",
      "15:10",
      "16:00",
      "16:50",
      "17:40"
     ]
    },
    {
     "id": "servicos",
     "rotulo": "Serviços",
     "tipo": "itens",
     "ex": [
      [
       "Sessão de fisioterapia",
       110,
       1
      ],
      [
       "Avaliação",
       150,
       1
      ],
      [
       "RPG",
       140,
       1
      ],
      [
       "Pilates clínico",
       120,
       1
      ],
      [
       "Liberação miofascial",
       130,
       1
      ]
     ],
     "exMax": 1,
     "colDesc": "Serviço",
     "fonte": "servicos"
    },
    {
     "id": "status",
     "rotulo": "Situação",
     "tipo": "sel",
     "obrig": true,
     "opcoes": [
      "Agendado",
      "Confirmado",
      "Atendido",
      "Faltou",
      "Cancelado"
     ],
     "exPeso": [
      0.08,
      0.07,
      0.72,
      0.06,
      0.07
     ]
    },
    {
     "id": "pagamento",
     "rotulo": "Pagamento",
     "tipo": "sel",
     "opcoes": [
      "Pix",
      "Dinheiro",
      "Cartão de débito",
      "Cartão de crédito",
      "A receber"
     ],
     "exPeso": [
      0.42,
      0.14,
      0.16,
      0.18,
      0.1
     ]
    },
    {
     "id": "obs",
     "rotulo": "Observações",
     "tipo": "longo"
    }
   ],
   "colunas": [
    "paciente",
    "data",
    "hora",
    "profissional",
    "servicos",
    "status"
   ],
   "filtros": [
    "status",
    "profissional"
   ],
   "agenda": {
    "data": "data",
    "hora": "hora",
    "mostrar": [
     "profissional",
     "servicos",
     "status"
    ]
   },
   "imprimir": {
    "titulo": "Recibo de sessão",
    "campos": [
     "paciente",
     "profissional",
     "data",
     "hora",
     "pagamento"
    ],
    "assinaturas": [
     "Fisioterapeuta responsável"
    ]
   },
   "exAjuste": [
    {
     "se": [
      "data",
      "futuro"
     ],
     "campo": "status",
     "valor": [
      "Agendado",
      "Confirmado",
      "Confirmado"
     ]
    },
    {
     "se": [
      [
       "data",
       "passado"
      ],
      [
       "status",
       "em",
       [
        "Agendado",
        "Confirmado"
       ]
      ]
     ],
     "campo": "status",
     "valor": "Atendido"
    }
   ]
  },
  {
   "id": "evolucoes",
   "nome": "Evolução",
   "fem": true,
   "plural": "Prontuário",
   "titulo": "paciente",
   "exN": 14,
   "campos": [
    {
     "id": "paciente",
     "rotulo": "Paciente",
     "tipo": "ref",
     "obrig": true,
     "ref": "pacientes"
    },
    {
     "id": "data",
     "rotulo": "Data",
     "tipo": "data",
     "obrig": true,
     "padrao": "hoje",
     "exDias": [
      -60,
      0
     ]
    },
    {
     "id": "relato",
     "rotulo": "Relato / queixa",
     "tipo": "longo",
     "ex": [
      "Dor 6/10 ao subir escada",
      "Melhora da amplitude",
      "Dor noturna diminuiu",
      "Primeira sessão: avaliação postural"
     ]
    },
    {
     "id": "conduta",
     "rotulo": "Conduta e orientações",
     "tipo": "longo",
     "ex": [
      "Fortalecimento de quadríceps",
      "Alongamentos e gelo em casa",
      "Progredir carga na próxima",
      "Manter exercícios domiciliares"
     ]
    },
    {
     "id": "retorno",
     "rotulo": "Retorno",
     "tipo": "data",
     "exDias": [
      5,
      40
     ]
    }
   ],
   "colunas": [
    "paciente",
    "data",
    "retorno"
   ],
   "imprimir": {
    "titulo": "Registro de atendimento",
    "assinaturas": [
     "Profissional responsável"
    ]
   }
  },
  {
   "id": "despesas",
   "nome": "Despesa",
   "fem": true,
   "plural": "Despesas",
   "exN": 18,
   "campos": [
    {
     "id": "descricao",
     "rotulo": "Descrição",
     "tipo": "texto",
     "obrig": true,
     "ex": [
      "Aluguel da clínica",
      "Faixas elásticas e bolas",
      "Gel e eletrodos",
      "Manutenção de aparelho",
      "Conta de luz",
      "Lavanderia"
     ]
    },
    {
     "id": "categoria",
     "rotulo": "Categoria",
     "tipo": "sel",
     "opcoes": [
      "Produtos",
      "Aluguel",
      "Contas",
      "Equipamentos",
      "Marketing",
      "Outros"
     ]
    },
    {
     "id": "valor",
     "rotulo": "Valor",
     "tipo": "moeda",
     "obrig": true,
     "faixa": [
      40,
      900
     ]
    },
    {
     "id": "data",
     "rotulo": "Vencimento",
     "tipo": "data",
     "obrig": true,
     "padrao": "hoje",
     "exDias": [
      -80,
      15
     ]
    },
    {
     "id": "situacao",
     "rotulo": "Situação",
     "tipo": "sel",
     "opcoes": [
      "Em aberto",
      "Pago"
     ],
     "exPeso": [
      0.3,
      0.7
     ]
    }
   ],
   "colunas": [
    "descricao",
    "categoria",
    "data",
    "valor",
    "situacao"
   ],
   "filtros": [
    "situacao",
    "categoria"
   ],
   "exAjuste": [
    {
     "se": [
      "data",
      "passado"
     ],
     "campo": "situacao",
     "valor": "Pago"
    }
   ]
  }
 ],
 "painel": {
  "cartoes": [
   {
    "rotulo": "Sessões hoje",
    "ent": "agenda",
    "op": "contar",
    "campo": null,
    "onde": [
     [
      "data",
      "hoje"
     ],
     [
      "status",
      "fora",
      [
       "Cancelado"
      ]
     ]
    ]
   },
   {
    "rotulo": "Faturado no mês",
    "ent": "agenda",
    "op": "somar",
    "campo": "servicos",
    "onde": [
     [
      "data",
      "mes"
     ],
     [
      "status",
      "=",
      "Atendido"
     ]
    ]
   },
   {
    "rotulo": "A receber",
    "ent": "agenda",
    "op": "somar",
    "campo": "servicos",
    "onde": [
     [
      "pagamento",
      "=",
      "A receber"
     ],
     [
      "status",
      "=",
      "Atendido"
     ]
    ]
   },
   {
    "rotulo": "Despesas do mês",
    "ent": "despesas",
    "op": "somar",
    "campo": "valor",
    "onde": [
     [
      "data",
      "mes"
     ]
    ]
   },
   {
    "rotulo": "Pacientes cadastrados",
    "ent": "pacientes",
    "op": "contar"
   }
  ],
  "graficos": [
   {
    "titulo": "Faturamento por mês",
    "ent": "agenda",
    "por": "mes",
    "somar": "servicos",
    "onde": [
     [
      "status",
      "=",
      "Atendido"
     ]
    ]
   },
   {
    "titulo": "Faturamento por profissional (mês)",
    "ent": "agenda",
    "por": "profissional",
    "somar": "servicos",
    "onde": [
     [
      "status",
      "=",
      "Atendido"
     ]
    ],
    "periodo": "mes",
    "tipo": "pizza"
   }
  ],
  "listas": [
   {
    "titulo": "Sessões de hoje",
    "ent": "agenda",
    "onde": [
     [
      "data",
      "hoje"
     ]
    ],
    "ordem": "hora",
    "mostrar": [
     "hora",
     "profissional",
     "status"
    ],
    "limite": 10,
    "vazio": "Nada marcado para hoje."
   },
   {
    "titulo": "Aniversariantes do mês",
    "ent": "pacientes",
    "onde": [
     [
      "nascimento",
      "aniversarioMes"
     ]
    ],
    "ordem": "nome",
    "mostrar": [
     "telefone",
     "nascimento"
    ],
    "vazio": "Ninguém faz aniversário este mês."
   },
   {
    "titulo": "Contas em aberto",
    "ent": "despesas",
    "onde": [
     [
      "situacao",
      "=",
      "Em aberto"
     ]
    ],
    "ordem": "data",
    "mostrar": [
     "data",
     "categoria"
    ],
    "valor": "valor"
   }
  ]
 },
 "relatorios": [
  {
   "titulo": "Faturamento por profissional",
   "ent": "agenda",
   "por": "profissional",
   "somar": "servicos",
   "onde": [
    [
     "status",
     "=",
     "Atendido"
    ]
   ]
  },
  {
   "titulo": "Faturamento por forma de pagamento",
   "ent": "agenda",
   "por": "pagamento",
   "somar": "servicos",
   "onde": [
    [
     "status",
     "=",
     "Atendido"
    ]
   ],
   "tipo": "pizza"
  },
  {
   "titulo": "Faturamento por mês",
   "ent": "agenda",
   "por": "mes",
   "somar": "servicos",
   "onde": [
    [
     "status",
     "=",
     "Atendido"
    ]
   ]
  },
  {
   "titulo": "Atendimentos por dia da semana",
   "ent": "agenda",
   "por": "dsem",
   "somar": null,
   "onde": [
    [
     "status",
     "=",
     "Atendido"
    ]
   ]
  },
  {
   "titulo": "Sessões por situação",
   "ent": "agenda",
   "por": "status",
   "somar": null
  },
  {
   "titulo": "Quem mais gerou faturamento (paciente)",
   "ent": "agenda",
   "por": "paciente",
   "somar": "servicos",
   "onde": [
    [
     "status",
     "=",
     "Atendido"
    ]
   ],
   "limite": 10
  },
  {
   "titulo": "Despesas por categoria",
   "ent": "despesas",
   "por": "categoria",
   "somar": "valor",
   "tipo": "pizza"
  }
 ],
 "marca": {
  "nome": "Espaço Movimente-Se",
  "cor": "#0f766e",
  "cor2": "#f59e0b",
  "logo": "data:image/png;base64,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"
 }
};
