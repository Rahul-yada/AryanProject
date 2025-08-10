export const getUserRole = (doc, userId) => {
  if (doc.owner.equals(userId)) return 'owner';

  const collaborator = doc.collaborators.find(c => c.user.equals(userId));
  return collaborator?.role || 'none';
};

export const canEdit = (role) => ['owner', 'editor'].includes(role);
export const canView = (role) => ['owner', 'editor', 'viewer'].includes(role);
