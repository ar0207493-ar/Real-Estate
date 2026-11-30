export function imageProps(props, images) {
  const image = images[props.src];
  if (!image) return props;
  return {...props, src:image.src, srcSet:image.srcSet,
    sizes:props.sizes || '(max-width:768px) 100vw, 70vw',
    width:props.width || image.width, height:props.height || image.height,
    decoding:props.decoding || 'async'};
}
