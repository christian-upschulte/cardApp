import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export type PageSize = '8.5x11' | '11x17'

interface Layout {
  cols: number
  rows: number
  pageW: number  // inches
  pageH: number  // inches
  label: string
}

export const PAGE_LAYOUTS: Record<PageSize, Layout> = {
  '8.5x11': { cols: 3, rows: 3, pageW: 8.5, pageH: 11, label: '8.5 × 11" (9 cards/sheet)' },
  '11x17':  { cols: 6, rows: 3, pageW: 17,  pageH: 11, label: '11 × 17" landscape (18 cards/sheet)' },
}

const CARD_W_IN = 2.5
const CARD_H_IN = 3.5
const DPI = 150  // canvas capture resolution

export async function captureCardElement(el: HTMLElement): Promise<string> {
  const canvas = await html2canvas(el, {
    scale: DPI / 96,
    useCORS: true,
    backgroundColor: null,
    logging: false,
  })
  return canvas.toDataURL('image/png')
}

export async function exportToPDF(
  cardDataUrls: string[],
  pageSize: PageSize
): Promise<void> {
  const layout = PAGE_LAYOUTS[pageSize]
  const { cols, rows, pageW, pageH } = layout

  const orientation = pageW > pageH ? 'l' : 'p'
  const pdf = new jsPDF({ orientation, unit: 'in', format: [pageW, pageH] })

  const marginX = (pageW - cols * CARD_W_IN) / 2
  const marginY = (pageH - rows * CARD_H_IN) / 2

  let cardIndex = 0
  let pageIndex = 0

  while (cardIndex < cardDataUrls.length) {
    if (pageIndex > 0) pdf.addPage([pageW, pageH], orientation)

    for (let row = 0; row < rows && cardIndex < cardDataUrls.length; row++) {
      for (let col = 0; col < cols && cardIndex < cardDataUrls.length; col++) {
        const x = marginX + col * CARD_W_IN
        const y = marginY + row * CARD_H_IN
        pdf.addImage(cardDataUrls[cardIndex], 'PNG', x, y, CARD_W_IN, CARD_H_IN)

        // Cut guides
        pdf.setDrawColor(200, 200, 200)
        pdf.setLineWidth(0.005)
        pdf.rect(x, y, CARD_W_IN, CARD_H_IN)

        cardIndex++
      }
    }
    pageIndex++
  }

  pdf.save('cards.pdf')
}
