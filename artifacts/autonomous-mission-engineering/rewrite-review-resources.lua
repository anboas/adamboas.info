function Image(image)
  if image.src:match("^/papers/") then
    image.src = "../../public" .. image.src
  end
  return image
end
