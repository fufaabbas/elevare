import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export async function generateChecklistPDF() {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]); // A4
  const { height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let yPosition = height - 50;

  // Título
  page.drawText('Checklist Gratuito', {
    x: 50,
    y: yPosition,
    size: 28,
    font: boldFont,
    color: rgb(0.2, 0.5, 0.2), // Verde
  });

  yPosition -= 40;
  page.drawText('7 Erros que Destroem a Experiência do Paciente', {
    x: 50,
    y: yPosition,
    size: 16,
    font: boldFont,
    color: rgb(0.3, 0.3, 0.3),
  });

  yPosition -= 50;

  // Conteúdo
  const items = [
    '1. Recepção Desorganizada - Pacientes esperando sem informação',
    '2. Falta de Empatia - Equipe sem treinamento em comunicação',
    '3. Ambiente Desagradável - Consultório sem cuidado com detalhes',
    '4. Comunicação Confusa - Não explicar procedimentos claramente',
    '5. Falta de Acompanhamento - Não ligar após o atendimento',
    '6. Processos Lentos - Agendamentos complicados',
    '7. Sem Diferencial - Não se destacar da concorrência',
  ];

  items.forEach((item) => {
    page.drawText(item, {
      x: 50,
      y: yPosition,
      size: 12,
      font,
      color: rgb(0, 0, 0),
      maxWidth: 495,
    });
    yPosition -= 30;
  });

  yPosition -= 20;
  page.drawText('Como Corrigir Esses Erros?', {
    x: 50,
    y: yPosition,
    size: 14,
    font: boldFont,
    color: rgb(0.2, 0.5, 0.2),
  });

  yPosition -= 30;

  const solutions = [
    '✓ Treinar sua equipe em atendimento premium',
    '✓ Criar processos padronizados e eficientes',
    '✓ Investir na experiência sensorial do consultório',
    '✓ Implementar um sistema de acompanhamento pós-atendimento',
    '✓ Desenvolver um método único que te diferencie',
  ];

  solutions.forEach((solution) => {
    page.drawText(solution, {
      x: 50,
      y: yPosition,
      size: 11,
      font,
      color: rgb(0, 0, 0),
    });
    yPosition -= 25;
  });

  yPosition -= 30;
  page.drawText('Próximos Passos', {
    x: 50,
    y: yPosition,
    size: 14,
    font: boldFont,
    color: rgb(0.2, 0.5, 0.2),
  });

  yPosition -= 30;
  page.drawText(
    'Agende uma reunião comigo para um diagnóstico completo da experiência do seu paciente.',
    {
      x: 50,
      y: yPosition,
      size: 11,
      font,
      color: rgb(0, 0, 0),
      maxWidth: 495,
    }
  );

  yPosition -= 40;
  page.drawText('Fufa Abbas', {
    x: 50,
    y: yPosition,
    size: 12,
    font: boldFont,
    color: rgb(0.2, 0.5, 0.2),
  });

  yPosition -= 20;
  page.drawText('Estrategista em Experiência do Cliente', {
    x: 50,
    y: yPosition,
    size: 10,
    font,
    color: rgb(0.5, 0.5, 0.5),
  });

  yPosition -= 20;
  page.drawText('fufaabbas.com', {
    x: 50,
    y: yPosition,
    size: 10,
    font,
    color: rgb(0.5, 0.5, 0.5),
  });

  const pdfBytes = await pdfDoc.save();
  return new Uint8Array(pdfBytes);
}
