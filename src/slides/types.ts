export interface SlideProps {
  /**
   * True when this slide is the active (entering or settled) slide.
   * Use to gate CountUp animations and staggered content reveals.
   */
  isActive: boolean
}
